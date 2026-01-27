import React, { Suspense, useEffect, useRef, useState } from 'react';
import {
    Badge,
    Button,
    Cascader,
    Checkbox,
    ColorPicker,
    DatePicker,
    Form,
    Input,
    InputNumber,
    Mentions,
    Modal,
    Radio,
    Rate,
    Select,
    Slider,
    Switch,
    Transfer,
    Tree,
    TimePicker,
    TreeSelect,
    Upload, FormInstance
} from 'antd';
import EditOutlined from "@ant-design/icons/EditOutlined";

// 明确声明每个组件都是 React.ComponentType
const ComponentMap: Record<string, React.ComponentType<any>> = {
    Cascader,
    Checkbox,
    ColorPicker,
    DatePicker,
    Input,
    InputNumber,
    Mentions,
    Radio,
    Rate,
    Select,
    Slider,
    Switch,
    Transfer,
    Tree,
    TreeSelect,
    Upload,

    Button,
    // 添加图标组件
    EditOutlined,
};

// 组件类型的中文名称映射
export const ComponentTypeLabels: Record<string, string> = {
    Cascader: '级联选择器',
    Checkbox: '复选框',
    ColorPicker: '颜色选择器',
    DatePicker: '日期选择器',
    Input: '输入框',
    InputNumber: '数字输入框',
    Mentions: '提及',
    Radio: '单选框',
    Rate: '评分',
    Select: '选择器',
    Slider: '滑块',
    Switch: '开关',
    Transfer: '穿梭框',
    Tree: '树形组件',
    TreeSelect: '树选择',
    Upload: '上传',
};

// 组件属性类型定义
export type PropType = 'string' | 'number' | 'boolean' | 'array' | 'object' | 'function' | 'component' | 'conditional';

// 函数属性配置接口
export interface FunctionConfig {
    type: 'function';
    params: string[];
    body: string;
}

// 组件属性配置接口
export interface ComponentConfig {
    type: 'component';
    name: string;
    props?: Record<string, any>;
    children?: any;
}

// 条件渲染属性配置接口
export interface ConditionalConfig {
    type: 'conditional';
    condition: string;
    trueValue: any;
    falseValue: any;
}

// 组件属性配置项
export interface ComponentPropConfig {
    label: string;       // 中文属性名称
    type: PropType;      // 属性类型
    defaultValue?: any;  // 默认值
    description?: string;// 属性描述
}

// 组件属性映射表
export const ComponentPropsMap: Record<string, Record<string, ComponentPropConfig>> = {
    Input: {
        placeholder: { label: '占位符', type: 'string', description: '输入框占位文本' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用输入框' },
        readOnly: { label: '只读', type: 'boolean', description: '是否只读' },
        size: { label: '尺寸', type: 'string', description: '输入框尺寸', defaultValue: 'middle' },
        maxLength: { label: '最大长度', type: 'number', description: '最大输入长度' },
        showCount: { label: '显示字数统计', type: 'boolean', description: '是否显示字数统计' },
        // 扩展复杂属性
        prefix: { label: '前缀', type: 'component', description: '输入框前缀元素' },
        suffix: { label: '后缀', type: 'object', description: '输入框后缀元素' },
        addonBefore: { label: '前置标签', type: 'object', description: '输入框前置标签' },
        addonAfter: { label: '后置标签', type: 'object', description: '输入框后置标签' },
        autoComplete: { label: '自动完成', type: 'string', description: '自动完成属性' },
        onChange: { label: '变化事件', type: 'function', description: '输入框变化时的回调' },
    },
    InputNumber: {
        min: { label: '最小值', type: 'number', description: '最小值' },
        max: { label: '最大值', type: 'number', description: '最大值' },
        step: { label: '步长', type: 'number', description: '每次增减的步长' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        precision: { label: '精度', type: 'number', description: '数值精度' },
        placeholder: { label: '占位符', type: 'string', description: '输入框占位文本' },
        // 扩展复杂属性
        formatter: { label: '格式化函数', type: 'function', description: '数值格式化函数' },
        parser: { label: '解析函数', type: 'function', description: '数值解析函数' },
        stepStrictly: { label: '严格步长', type: 'boolean', description: '是否严格限制步长' },
        stringMode: { label: '字符串模式', type: 'boolean', description: '是否以字符串模式处理值' },
        size: { label: '尺寸', type: 'string', description: '输入框尺寸' },
    },
    Select: {
        placeholder: { label: '占位符', type: 'string', description: '选择框占位文本' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        allowClear: { label: '允许清除', type: 'boolean', description: '是否允许清除选中值' },
        mode: { label: '模式', type: 'string', description: '选择模式，支持单选和多选', defaultValue: 'default' },
        showSearch: { label: '显示搜索', type: 'boolean', description: '是否可搜索' },
        // 扩展复杂属性
        filterOption: { label: '过滤选项', type: 'function', description: '自定义过滤逻辑' },
        optionFilterProp: { label: '过滤属性', type: 'string', description: '选项过滤属性' },
        dropdownRender: { label: '下拉渲染', type: 'function', description: '自定义下拉菜单渲染' },
        labelInValue: { label: '标签值模式', type: 'boolean', description: '是否将label和value都作为值返回' },
        size: { label: '尺寸', type: 'string', description: '选择框尺寸' },
    },
    Switch: {
        checkedChildren: { label: '选中时内容', type: 'string', description: '选中时显示的内容' },
        unCheckedChildren: { label: '未选中时内容', type: 'string', description: '未选中时显示的内容' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        checked: { label: '默认选中', type: 'boolean', description: '是否默认选中' },
        // 扩展复杂属性
        loading: { label: '加载状态', type: 'boolean', description: '开关加载状态' },
        size: { label: '尺寸', type: 'string', description: '开关尺寸' },
        onChange: { label: '变化事件', type: 'function', description: '开关状态变化时的回调' },
    },
    DatePicker: {
        placeholder: { label: '占位符', type: 'string', description: '日期选择器占位文本' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        showTime: { label: '显示时间', type: 'boolean', description: '是否显示时间选择' },
        format: { label: '格式化', type: 'string', description: '日期格式化字符串', defaultValue: 'YYYY-MM-DD' },
        allowClear: { label: '允许清除', type: 'boolean', description: '是否允许清除选中值' },
        // 扩展复杂属性
        ranges: { label: '预设范围', type: 'object', description: '预设的时间范围选项' },
        picker: { label: '选择器类型', type: 'string', description: '日期选择器类型（date/week/month/quarter/year）' },
        disabledDate: { label: '禁用日期', type: 'function', description: '自定义禁用日期逻辑' },
        disabledTime: { label: '禁用时间', type: 'function', description: '自定义禁用时间逻辑' },
        size: { label: '尺寸', type: 'string', description: '选择器尺寸' },
    },
    Checkbox: {
        checked: { label: '默认选中', type: 'boolean', description: '是否默认选中' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        indeterminate: { label: '半选状态', type: 'boolean', description: '是否处于半选状态' },
        // 扩展复杂属性
        label: { label: '复选框标签', type: 'string', description: '复选框的显示文本' },
        value: { label: '复选框值', type: 'string', description: '复选框的值' },
        onChange: { label: '变化事件', type: 'function', description: '复选框状态变化时的回调' },
    },
    Radio: {
        checked: { label: '默认选中', type: 'boolean', description: '是否默认选中' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        // 扩展复杂属性
        value: { label: '单选框值', type: 'string', description: '单选框的值' },
        onChange: { label: '变化事件', type: 'function', description: '单选框状态变化时的回调' },
        name: { label: '名称', type: 'string', description: '单选框组的名称' },
    },
    Slider: {
        min: { label: '最小值', type: 'number', description: '最小值', defaultValue: 0 },
        max: { label: '最大值', type: 'number', description: '最大值', defaultValue: 100 },
        step: { label: '步长', type: 'number', description: '每次增减的步长', defaultValue: 1 },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        range: { label: '范围选择', type: 'boolean', description: '是否为范围选择' },
        // 扩展复杂属性
        tooltipVisible: { label: '提示框可见', type: 'boolean', description: '提示框是否可见' },
        tooltipFormatter: { label: '提示框格式化', type: 'function', description: '自定义提示框内容' },
        marks: { label: '刻度标记', type: 'object', description: '自定义刻度标记' },
        vertical: { label: '垂直模式', type: 'boolean', description: '是否垂直显示' },
        dot: { label: '显示点', type: 'boolean', description: '是否显示滑块点' },
    },
    Rate: {
        count: { label: '评分数量', type: 'number', description: '评分的星星数量', defaultValue: 5 },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        allowHalf: { label: '允许半星', type: 'boolean', description: '是否允许半星评分' },
        // 扩展复杂属性
        character: { label: '自定义字符', type: 'object', description: '自定义评分字符' },
        tooltips: { label: '提示信息', type: 'array', description: '各分数对应的提示文本' },
        onChange: { label: '变化事件', type: 'function', description: '评分变化时的回调' },
    },
    Cascader: {
        placeholder: { label: '占位符', type: 'string', description: '级联选择器占位文本' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        allowClear: { label: '允许清除', type: 'boolean', description: '是否允许清除选中值' },
        showSearch: { label: '显示搜索', type: 'boolean', description: '是否可搜索' },
        multiple: { label: '多选', type: 'boolean', description: '是否支持多选' },
        // 扩展复杂属性
        fieldNames: { label: '字段名映射', type: 'object', description: '自定义字段名映射' },
        expandTrigger: { label: '展开触发', type: 'string', description: '展开触发方式' },
        displayRender: { label: '显示渲染', type: 'function', description: '自定义显示内容' },
        size: { label: '尺寸', type: 'string', description: '选择器尺寸' },
    },
    Tree: {
        defaultExpandAll: { label: '默认展开所有节点', type: 'boolean', description: '是否默认展开所有树节点' },
        defaultSelectedKeys: { label: '默认选中节点', type: 'array', description: '默认选中的节点key数组' },
        defaultExpandedKeys: { label: '默认展开节点', type: 'array', description: '默认展开的节点key数组' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        // 扩展复杂属性
        treeData: { label: '树数据', type: 'array', description: '树形结构数据' },
        titleRender: { label: '标题渲染', type: 'function', description: '自定义节点标题渲染' },
        onSelect: { label: '选择事件', type: 'function', description: '节点选择时的回调' },
        onExpand: { label: '展开事件', type: 'function', description: '节点展开/折叠时的回调' },
        checkable: { label: '可选', type: 'boolean', description: '是否支持节点选择' },
    },
    TreeSelect: {
        placeholder: { label: '占位符', type: 'string', description: '树选择占位文本' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        allowClear: { label: '允许清除', type: 'boolean', description: '是否允许清除选中值' },
        showSearch: { label: '显示搜索', type: 'boolean', description: '是否可搜索' },
        multiple: { label: '多选', type: 'boolean', description: '是否支持多选' },
        // 扩展复杂属性
        treeData: { label: '树数据', type: 'array', description: '树形结构数据' },
        treeDefaultExpandAll: { label: '树默认展开', type: 'boolean', description: '树是否默认展开所有节点' },
        treeNodeFilterProp: { label: '树节点过滤属性', type: 'string', description: '树节点过滤的属性名' },
        treeCheckable: { label: '树节点可选', type: 'boolean', description: '树节点是否支持选择' },
        size: { label: '尺寸', type: 'string', description: '选择器尺寸' },
    },
    ColorPicker: {
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        showText: { label: '显示颜色值', type: 'boolean', description: '是否在选择器下方显示颜色值' },
        format: { label: '颜色格式', type: 'string', description: '颜色格式，支持hex、rgb、hsl', defaultValue: 'hex' },
        // 扩展复杂属性
        allowClear: { label: '允许清除', type: 'boolean', description: '是否允许清除选中颜色' },
        size: { label: '尺寸', type: 'string', description: '颜色选择器尺寸' },
        showAlpha: { label: '显示透明度', type: 'boolean', description: '是否显示透明度选择' },
        onChange: { label: '变化事件', type: 'function', description: '颜色变化时的回调' },
    },
    Upload: {
        action: { label: '上传地址', type: 'string', description: '文件上传的接口地址' },
        name: { label: '文件字段名', type: 'string', description: '上传文件的字段名', defaultValue: 'file' },
        accept: { label: '接受的文件类型', type: 'string', description: '接受上传的文件类型' },
        multiple: { label: '支持多选', type: 'boolean', description: '是否支持多选文件' },
        maxCount: { label: '最大上传数量', type: 'number', description: '最大上传文件数量' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用上传' },
        // 扩展复杂属性
        beforeUpload: { label: '上传前处理', type: 'function', description: '文件上传前的处理函数' },
        customRequest: { label: '自定义上传', type: 'function', description: '自定义上传请求' },
        fileList: { label: '文件列表', type: 'array', description: '已上传的文件列表' },
        onChange: { label: '变化事件', type: 'function', description: '文件上传状态变化时的回调' },
        listType: { label: '列表类型', type: 'string', description: '文件列表的展示类型' },
    },
    Mentions: {
        placeholder: { label: '占位符', type: 'string', description: '提及组件占位文本' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        notFoundContent: { label: '无匹配内容', type: 'string', description: '无匹配选项时显示的内容' },
        // 扩展复杂属性
        options: { label: '提及选项', type: 'array', description: '提及的选项列表' },
        prefix: { label: '前缀', type: 'string', description: '触发提及的前缀字符' },
        split: { label: '分割字符', type: 'string', description: '提及项的分割字符' },
        onChange: { label: '变化事件', type: 'function', description: '内容变化时的回调' },
    },
    Transfer: {
        dataSource: { label: '数据源', type: 'array', description: '穿梭框数据源' },
        disabled: { label: '禁用', type: 'boolean', description: '是否禁用' },
        showSearch: { label: '显示搜索', type: 'boolean', description: '是否可搜索' },
        titles: { label: '列表标题', type: 'array', description: '左右两列的标题数组' },
        // 扩展复杂属性
        render: { label: '渲染函数', type: 'function', description: '自定义渲染项' },
        onSelectChange: { label: '选择变化事件', type: 'function', description: '选中项变化时的回调' },
        onScroll: { label: '滚动事件', type: 'function', description: '列表滚动时的回调' },
        listStyle: { label: '列表样式', type: 'object', description: '左右两列的样式' },
    },
};

// 导出组件类型选项，用于Select组件
export const COMPONENT_OPTIONS = Object.entries(ComponentTypeLabels).map(([value, label]) => ({
    value,
    label,
}));

// 复杂属性类型的接口定义
export type ComplexPropValue = FunctionConfig | ComponentConfig | ConditionalConfig | any;

// 组件属性接口
export interface CommonCustomComponentProps {
    componentKey: string;
    componentType: string;
    componentName: string;
    componentLabel: string;
    componentProps?: Record<string, ComplexPropValue>;
    componentFormItemProps?: Partial<React.ComponentProps<typeof Form.Item>>;
    // 上下文，用于处理复杂属性
    context?: Record<string, any>;
}

// 函数配置接口
export interface FunctionConfig {
    type: 'function';
    params: string[];
    body: string;
}

// 组件配置接口
export interface ComponentConfig {
    type: 'component';
    name: string;
    props?: Record<string, any>;
    children?: any;
}

// 条件配置接口
export interface ConditionalConfig {
    type: 'conditional';
    condition: string;
    trueValue: any;
    falseValue: any;
}

// 处理组件属性
const processComponentProps = (props: Record<string, ComplexPropValue> | undefined, context: Record<string, any> = {}): Record<string, any> => {
    if (!props) return {};

    const processedProps: Record<string, any> = {};

    // 内部属性列表，不应该传递给DOM元素
    const internalProps = ['componentKey', 'componentType', 'componentName', 'componentLabel', "componentProps", 'componentFormItemProps'];

    Object.entries(props).forEach(([key, value]) => {

        // 跳过内部属性
        if (internalProps.includes(key)) return;

        // 如果是对象类型，检查是否是复杂属性配置
        if (value && typeof value === 'object' && 'type' in value) {
            switch (value.type) {
                case 'function': {
                    // 处理函数类型的属性
                    const funcConfig = value as FunctionConfig;
                    try {
                        // // 创建函数
                        // processedProps[key] = new Function(...funcConfig.params, funcConfig.body);
                        // 创建函数并绑定正确的执行上下文

                        // const func = new Function(...funcConfig.params, funcConfig.body);
                        // // 将函数绑定到当前上下文或适当的执行环境
                        // processedProps[key] = func.bind(context);

                        // 创建函数并确保 context 被正确传递
                        processedProps[key] = (...args: any[]) => {
                            const func = new Function('context', ...funcConfig.params, funcConfig.body);
                            return func(context, ...args);
                        };
                    } catch (error) {
                        console.error(`Error creating function for prop '${key}':`, error);
                        processedProps[key] = () => {};
                    }
                    break;
                }
                case 'component': {
                    // 处理组件类型的属性
                    const componentConfig = value as ComponentConfig;
                    const Component = context[componentConfig.name] || ComponentMap[componentConfig.name];

                    if (Component) {
                        // 递归处理组件的属性
                        const processedComponentProps = processComponentProps(componentConfig.props, context);
                        // 创建组件
                        processedProps[key] = React.createElement(Component, processedComponentProps, componentConfig.children);
                    } else {
                        console.warn(`Component '${componentConfig.name}' not found in context or ComponentMap`);
                        processedProps[key] = null;
                    }
                    break;
                }
                case 'conditional': {
                    // 处理条件渲染的属性
                    const conditionalConfig = value as ConditionalConfig;
                    // 计算条件值
                    const conditionValue = typeof conditionalConfig.condition === 'string'
                        ? context[conditionalConfig.condition]
                        : conditionalConfig.condition;
                    // 根据条件选择值
                    const selectedValue = conditionValue
                        ? conditionalConfig.trueValue
                        : conditionalConfig.falseValue;
                    // 递归处理选中值
                    processedProps[key] = processComponentProps(selectedValue, context);
                    break;
                }
                default:
                    // 默认处理为普通对象
                    processedProps[key] = value;
            }
        } else {
            // 普通值类型
            processedProps[key] = value;
        }
    });

    return processedProps;
};

const CommonCustomComponent: React.FC<CommonCustomComponentProps> = (ivcProps) => {
    const {
        componentKey,
        componentType,
        componentName,
        componentLabel,
        componentProps,
        componentFormItemProps,
        context = {}
    } = ivcProps;

    let Component = ComponentMap[componentType];

    // 处理组件属性
    const processedProps = processComponentProps(componentProps, context);

    return (
        <Form.Item
            key={componentKey}
            name={componentName}
            label={componentLabel}
            {...componentFormItemProps}
        >
            {/* 使用 React.createElement 避免 TS2604 */}
            {Component && React.createElement(Component, processedProps)}
        </Form.Item>
    );
};

export default CommonCustomComponent;
