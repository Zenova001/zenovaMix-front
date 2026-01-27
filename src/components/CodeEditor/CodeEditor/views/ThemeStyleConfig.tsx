import React, { useState, useEffect } from 'react';
import { Card, Select, InputNumber, ColorPicker, Row, Col, Divider, Typography, Switch, Button, Input, Space, Table, Tag, message } from 'antd';
import type { Color } from 'antd/es/color-picker';
import type { ColumnsType } from 'antd/es/table';
import { StyleSpec } from 'style-mod';
import { PlusOutlined, DeleteOutlined, SaveOutlined, ReloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

// 主题选项类型
export interface ThemeOption {
    name: string;
    value: string;
    isDark: boolean;
}

// 自定义主题配置接口
export interface CustomThemeConfig {
    fontSize: number;
    lineHeight: number;
    fontFamily: string;
    backgroundColor: string;
    textColor: string;
    cursorColor: string;
    selectionColor: string;
    gutterBackground: string;
    gutterTextColor: string;
    activeLineGutterBackground: string;
    activeLineBackground: string;
    // 存储额外的动态样式配置
    customStyles?: Record<string, string>;
}

// 动态样式项接口
interface CustomStyleItem {
    key: string;
    selector: string;
    styleRule: string;
    value: string;
}

// 默认主题配置
const defaultThemeConfig: CustomThemeConfig = {
    fontSize: 14,
    lineHeight: 1.6,
    fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
    backgroundColor: '#ffffff',
    textColor: '#333333',
    cursorColor: '#000000',
    selectionColor: 'rgba(0, 0, 0, 0.1)',
    gutterBackground: '#f5f5f5',
    gutterTextColor: '#999999',
    activeLineGutterBackground: '#e6f7ff',
    activeLineBackground: '#f0f9ff',
    customStyles: {},
};

// 暗色主题配置
const darkThemeConfig: CustomThemeConfig = {
    fontSize: 14,
    lineHeight: 1.6,
    fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
    backgroundColor: '#1e1e1e',
    textColor: '#d4d4d4',
    cursorColor: '#ffffff',
    selectionColor: 'rgba(255, 255, 255, 0.2)',
    gutterBackground: '#1e1e1e',
    gutterTextColor: '#608b4e',
    activeLineGutterBackground: '#2c313c',
    activeLineBackground: '#2c313c',
    customStyles: {},
};

// 主题选项列表
const themeOptions: ThemeOption[] = [
    { name: '默认亮色', value: 'default', isDark: false },
    { name: '暗色主题', value: 'dark', isDark: true },
    { name: '自定义', value: 'custom', isDark: false },
];

// 常用选择器选项
const commonSelectors = [
    '.cm-editor',
    '.cm-content',
    '.cm-cursor',
    '.cm-selectionBackground',
    '.cm-activeLine',
    '.cm-gutters',
    '.cm-activeLineGutter',
    '.cm-line',
    '.cm-scroller',
    '.cm-focused',
];

// 常用样式属性选项
const commonStyleRules = [
    'color',
    'background-color',
    'font-size',
    'font-family',
    'line-height',
    'border',
    'padding',
    'margin',
    'cursor',
    'text-decoration',
];

const ThemeStyleConfig: React.FC<{ onThemeUpdate?: (themeConfig: { [p: string]: StyleSpec }) => void }> = ({ onThemeUpdate }) => {
    // 本地存储键名
    const STORAGE_KEY = 'code-editor-theme-config';

    // 当前选择的主题
    const [selectedTheme, setSelectedTheme] = useState<string>('default');
    // 是否启用暗色模式
    const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
    // 自定义主题配置
    const [themeConfig, setThemeConfig] = useState<CustomThemeConfig>({ ...defaultThemeConfig });
    // 动态样式列表
    const [customStyleItems, setCustomStyleItems] = useState<CustomStyleItem[]>([]);
    // 新样式项
    const [newStyleItem, setNewStyleItem] = useState<Partial<CustomStyleItem>>({
        selector: '',
        styleRule: '',
        value: '',
    });

    // 从本地存储加载配置
    useEffect(() => {
        const savedConfig = localStorage.getItem(STORAGE_KEY);
        if (savedConfig) {
            try {
                const parsedConfig = JSON.parse(savedConfig);
                setSelectedTheme(parsedConfig.selectedTheme || 'default');
                setIsDarkMode(parsedConfig.isDarkMode || false);
                setThemeConfig(parsedConfig.themeConfig || { ...defaultThemeConfig });

                // 转换customStyles为表格数据
                if (parsedConfig.themeConfig?.customStyles) {
                    const styleItems: CustomStyleItem[] = [];
                    Object.entries(parsedConfig.themeConfig.customStyles).forEach(([key, value]) => {
                        if (typeof value !== 'string') return;
                        // 解析key为selector和styleRule
                        const match = key.match(/^(.*?)::(.*?)$/);
                        if (match) {
                            styleItems.push({
                                key,
                                selector: match[1],
                                styleRule: match[2],
                                value,
                            });
                        }
                    });
                    setCustomStyleItems(styleItems);
                }
                message.success('已加载保存的主题配置');
            } catch (error) {
                console.error('加载主题配置失败:', error);
                message.error('加载主题配置失败');
            }
        }
    }, []);

    // 保存配置到本地存储
    const saveToLocalStorage = () => {
        const configToSave = {
            selectedTheme,
            isDarkMode,
            themeConfig,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(configToSave));
        message.success('主题配置已保存');
    };

    // 处理主题选择变更
    const handleThemeChange = (value: string) => {
        setSelectedTheme(value);
        const theme = themeOptions.find(option => option.value === value);
        if (theme) {
            setIsDarkMode(theme.isDark);
            // 如果是预设主题，加载对应的配置
            if (value === 'default') {
                setThemeConfig(prev => ({
                    ...defaultThemeConfig,
                    customStyles: prev.customStyles
                }));
            } else if (value === 'dark') {
                setThemeConfig(prev => ({
                    ...darkThemeConfig,
                    customStyles: prev.customStyles
                }));
            }
        }
    };

    // 处理主题配置变更
    const handleConfigChange = (key: keyof CustomThemeConfig, value: any) => {
        setThemeConfig(prev => ({
            ...prev,
            [key]: value,
        }));
        // 如果修改了配置，自动切换到自定义主题
        if (selectedTheme !== 'custom') {
            setSelectedTheme('custom');
        }
    };

    // 切换暗色模式
    const handleDarkModeToggle = (checked: boolean) => {
        setIsDarkMode(checked);
        if (checked) {
            setThemeConfig(prev => ({
                ...darkThemeConfig,
                customStyles: prev.customStyles
            }));
        } else {
            setThemeConfig(prev => ({
                ...defaultThemeConfig,
                customStyles: prev.customStyles
            }));
        }
        setSelectedTheme('custom');
    };

    // 添加新的自定义样式项
    const addCustomStyle = () => {
        if (!newStyleItem.selector || !newStyleItem.styleRule || !newStyleItem.value) {
            message.error('请填写完整的样式信息');
            return;
        }

        const key = `${newStyleItem.selector}::${newStyleItem.styleRule}`;

        // 检查是否已存在相同的选择器和样式规则
        const exists = customStyleItems.some(item => item.key === key);
        if (exists) {
            message.warning('该样式规则已存在');
            return;
        }

        const newItem: CustomStyleItem = {
            key,
            selector: newStyleItem.selector!,
            styleRule: newStyleItem.styleRule!,
            value: newStyleItem.value!,
        };

        const updatedItems = [...customStyleItems, newItem];
        setCustomStyleItems(updatedItems);

        // 更新themeConfig中的customStyles
        updateCustomStyles(updatedItems);

        // 重置新样式项
        setNewStyleItem({
            selector: '',
            styleRule: '',
            value: '',
        });

        message.success('样式添加成功');
    };

    // 删除自定义样式项
    const deleteCustomStyle = (key: string) => {
        const updatedItems = customStyleItems.filter(item => item.key !== key);
        setCustomStyleItems(updatedItems);
        updateCustomStyles(updatedItems);
        message.success('样式已删除');
    };

    // 更新自定义样式集合
    const updateCustomStyles = (items: CustomStyleItem[]) => {
        const customStyles: Record<string, string> = {};
        items.forEach(item => {
            customStyles[item.key] = item.value;
        });
        setThemeConfig(prev => ({
            ...prev,
            customStyles,
        }));
    };

    // 生成CodeMirror主题配置
    const generateThemeExtension = (): { [p: string]: StyleSpec } => {
        // 基础主题配置
        const baseTheme: { [p: string]: StyleSpec } = {
            '&': {
                height: '100%',
                fontSize: `${themeConfig.fontSize}px`,
                lineHeight: themeConfig.lineHeight,
                fontFamily: themeConfig.fontFamily,
                backgroundColor: themeConfig.backgroundColor,
                color: themeConfig.textColor,
            },
            '.cm-content': {
                caretColor: themeConfig.cursorColor,
            },
            '.cm-cursor, .cm-dropCursor': {
                borderLeftColor: themeConfig.cursorColor,
            },
            '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
                backgroundColor: themeConfig.selectionColor,
            },
            '.cm-activeLine': {
                backgroundColor: themeConfig.activeLineBackground,
            },
            '.cm-gutters': {
                backgroundColor: themeConfig.gutterBackground,
                color: themeConfig.gutterTextColor,
                border: 'none',
            },
            '.cm-activeLineGutter': {
                backgroundColor: themeConfig.activeLineGutterBackground,
            },
            '.cm-line': {
                padding: '0 8px',
            },
        };

        // 添加动态自定义样式
        if (themeConfig.customStyles) {
            Object.entries(themeConfig.customStyles).forEach(([key, value]) => {
                // 解析key为selector和styleRule
                const match = key.match(/^(.*?)::(.*?)$/);
                if (match) {
                    const [, selector, styleRule] = match;
                    if (!baseTheme[selector]) {
                        baseTheme[selector] = {};
                    }
                    (baseTheme[selector] as any)[styleRule] = value;
                }
            });
        }

        return baseTheme;
    };

    // 应用主题
    const applyTheme = () => {
        const themeExtension = generateThemeExtension();
        console.log('应用主题配置:', themeExtension);
        // 保存到本地存储
        saveToLocalStorage();
        // 调用回调通知父组件更新主题
        if (onThemeUpdate) {
            onThemeUpdate(themeExtension);
        }
        message.success('主题已应用');
    };

    // 重置为默认配置
    const resetToDefault = () => {
        setSelectedTheme('default');
        setIsDarkMode(false);
        setThemeConfig({ ...defaultThemeConfig });
        setCustomStyleItems([]);
        localStorage.removeItem(STORAGE_KEY);
        message.success('已重置为默认配置');
    };

    // 表格列配置
    const columns: ColumnsType<CustomStyleItem> = [
        {
            title: '选择器',
            dataIndex: 'selector',
            key: 'selector',
            render: (text) => <Tag color="blue">{text}</Tag>,
        },
        {
            title: '样式属性',
            dataIndex: 'styleRule',
            key: 'styleRule',
            render: (text) => <Tag color="green">{text}</Tag>,
        },
        {
            title: '值',
            dataIndex: 'value',
            key: 'value',
        },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => deleteCustomStyle(record.key)}
                >
                    删除
                </Button>
            ),
        },
    ];

    return (
        <Card title="主题样式配置" bordered={false}>
            <Row gutter={[16, 16]}>
                <Col span={24}>
                    <Title level={5}>主题选择</Title>
                    <Row gutter={[16, 8]}>
                        <Col span={8}>
                            <Text>预设主题：</Text>
                            <Select
                                value={selectedTheme}
                                onChange={handleThemeChange}
                                style={{ width: '100%' }}
                            >
                                {themeOptions.map(option => (
                                    <Option key={option.value} value={option.value}>
                                        {option.name}
                                    </Option>
                                ))}
                            </Select>
                        </Col>
                        <Col span={8}>
                            <Text>暗色模式：</Text>
                            <Switch
                                checked={isDarkMode}
                                onChange={handleDarkModeToggle}
                                checkedChildren="暗色"
                                unCheckedChildren="亮色"
                            />
                        </Col>
                        <Col span={8} style={{ textAlign: 'right' }}>
                            <Button
                                icon={<SaveOutlined />}
                                onClick={saveToLocalStorage}
                                style={{ marginRight: 8 }}
                            >
                                保存配置
                            </Button>
                            <Button
                                icon={<ReloadOutlined />}
                                danger
                                onClick={resetToDefault}
                            >
                                重置
                            </Button>
                        </Col>
                    </Row>
                </Col>

                <Col span={24}>
                    <Divider>基础样式配置</Divider>
                    <Row gutter={[16, 8]}>
                        <Col span={6}>
                            <Text>字体大小：</Text>
                            <InputNumber
                                min={10}
                                max={24}
                                value={themeConfig.fontSize}
                                onChange={(value) => value && handleConfigChange('fontSize', value)}
                                style={{ width: '100%' }}
                            />
                        </Col>
                        <Col span={6}>
                            <Text>行高：</Text>
                            <InputNumber
                                min={1.0}
                                max={3.0}
                                step={0.1}
                                value={themeConfig.lineHeight}
                                onChange={(value) => value && handleConfigChange('lineHeight', value)}
                                style={{ width: '100%' }}
                            />
                        </Col>
                        <Col span={12}>
                            <Text>字体：</Text>
                            <Input
                                value={themeConfig.fontFamily}
                                onChange={(e) => handleConfigChange('fontFamily', e.target.value)}
                                placeholder="Monaco, Menlo, 'Ubuntu Mono', monospace"
                            />
                        </Col>
                    </Row>

                    <Row gutter={[16, 8]} style={{ marginTop: 16 }}>
                        <Col span={8}>
                            <Text>背景颜色：</Text>
                            <ColorPicker
                                value={themeConfig.backgroundColor}
                                onChange={(color) => color && handleConfigChange('backgroundColor', color.toHexString())}
                                showText
                            />
                        </Col>
                        <Col span={8}>
                            <Text>文本颜色：</Text>
                            <ColorPicker
                                value={themeConfig.textColor}
                                onChange={(color) => color && handleConfigChange('textColor', color.toHexString())}
                                showText
                            />
                        </Col>
                        <Col span={8}>
                            <Text>光标颜色：</Text>
                            <ColorPicker
                                value={themeConfig.cursorColor}
                                onChange={(color) => color && handleConfigChange('cursorColor', color.toHexString())}
                                showText
                            />
                        </Col>
                    </Row>

                    <Row gutter={[16, 8]} style={{ marginTop: 16 }}>
                        <Col span={8}>
                            <Text>选中背景：</Text>
                            <ColorPicker
                                value={themeConfig.selectionColor}
                                onChange={(color) => color && handleConfigChange('selectionColor', color.toHexString())}
                                showText
                            />
                        </Col>
                        <Col span={8}>
                            <Text>行号背景：</Text>
                            <ColorPicker
                                value={themeConfig.gutterBackground}
                                onChange={(color) => color && handleConfigChange('gutterBackground', color.toHexString())}
                                showText
                            />
                        </Col>
                        <Col span={8}>
                            <Text>行号颜色：</Text>
                            <ColorPicker
                                value={themeConfig.gutterTextColor}
                                onChange={(color) => color && handleConfigChange('gutterTextColor', color.toHexString())}
                                showText
                            />
                        </Col>
                    </Row>

                    <Row gutter={[16, 8]} style={{ marginTop: 16 }}>
                        <Col span={12}>
                            <Text>活跃行背景：</Text>
                            <ColorPicker
                                value={themeConfig.activeLineBackground}
                                onChange={(color) => color && handleConfigChange('activeLineBackground', color.toHexString())}
                                showText
                            />
                        </Col>
                        <Col span={12}>
                            <Text>活跃行号背景：</Text>
                            <ColorPicker
                                value={themeConfig.activeLineGutterBackground}
                                onChange={(color) => color && handleConfigChange('activeLineGutterBackground', color.toHexString())}
                                showText
                            />
                        </Col>
                    </Row>
                </Col>

                <Col span={24}>
                    <Divider>动态样式配置（键值对）</Divider>
                    <Text type="secondary">在此处可以添加自定义的CSS选择器和样式规则，以进一步自定义编辑器外观</Text>

                    <Row gutter={[16, 8]} style={{ marginTop: 16 }}>
                        <Col span={6}>
                            <Text>CSS选择器：</Text>
                            <Select
                                placeholder="选择或输入CSS选择器"
                                value={newStyleItem.selector}
                                onChange={(value) => setNewStyleItem({ ...newStyleItem, selector: value })}
                                style={{ width: '100%' }}
                                allowClear
                                showSearch
                            >
                                {commonSelectors.map(selector => (
                                    <Option key={selector} value={selector}>{selector}</Option>
                                ))}
                            </Select>
                        </Col>
                        <Col span={6}>
                            <Text>样式属性：</Text>
                            <Select
                                placeholder="选择或输入样式属性"
                                value={newStyleItem.styleRule}
                                onChange={(value) => setNewStyleItem({ ...newStyleItem, styleRule: value })}
                                style={{ width: '100%' }}
                                allowClear
                                showSearch
                            >
                                {commonStyleRules.map(rule => (
                                    <Option key={rule} value={rule}>{rule}</Option>
                                ))}
                            </Select>
                        </Col>
                        <Col span={8}>
                            <Text>样式值：</Text>
                            <Input
                                placeholder="输入样式值"
                                value={newStyleItem.value}
                                onChange={(e) => setNewStyleItem({ ...newStyleItem, value: e.target.value })}
                            />
                        </Col>
                        <Col span={4} style={{ display: 'flex', alignItems: 'flex-end' }}>
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                onClick={addCustomStyle}
                                block
                            >
                                添加
                            </Button>
                        </Col>
                    </Row>

                    <div style={{ marginTop: 16 }}>
                        <Table
                            columns={columns}
                            dataSource={customStyleItems}
                            rowKey="key"
                            pagination={false}
                            size="small"
                        />
                    </div>
                </Col>

                <Col span={24} style={{ marginTop: 24, textAlign: 'center' }}>
                    <Button
                        type="primary"
                        size="large"
                        onClick={applyTheme}
                        style={{ marginRight: 16 }}
                    >
                        应用主题配置
                    </Button>
                </Col>
            </Row>
        </Card>
    );
};

export default ThemeStyleConfig;