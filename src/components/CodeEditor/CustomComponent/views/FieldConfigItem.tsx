import CommonCustomComponent, {
    COMPONENT_OPTIONS, ComponentConfig,
    ComponentPropConfig,
    ComponentPropsMap,
    FunctionConfig,
    CommonCustomComponentProps
} from "./CommonCustomComponent";
import {Button, Col, Form, Input, InputNumber, Popover, Row, Select, Switch} from "antd";
import {MinusOutlined} from "@ant-design/icons";
import FormItem from "antd/lib/form/FormItem";
import JsonKeyValueEditor, {JsonKeyValueEditorRef} from "./JsonKeyValueEditor";
import React, {useEffect, useRef, useState} from "react";
import serialize from 'serialize-javascript';











export const FIELD_TYPE_OPTIONS = [
    // 普通条件
    { value: 'boolean', label: '布尔类型' },
    { value: 'int', label: '整数类型' },
    { value: 'bigint', label: '长整数类' },
    { value: 'float', label: '浮点类型' },
    { value: 'numeric', label: '数值类型' },
    { value: 'text', label: '文本类型' },
    { value: 'varchar', label: '变量字符类型' },
    { value: 'char', label: '字符类型' },
    { value: 'date', label: '日期类型' },
    { value: 'time', label: '时间类型'},
    { value: 'timestamp', label: '时间戳类型' },
    { value: 'json', label: 'JSON类型' },
    { value: 'jsonb', label: 'JSONB类型' },
];



// 提取函数配置组件
const FunctionConfigComponent: React.FC<{
    propKey: string;
    currentValue: any;
    handleComponentPropChange: (propKey: string, value: any) => void;
    propConfig: ComponentPropConfig;
}> = ({ propKey, currentValue, handleComponentPropChange, propConfig }) => {
    const [functionForm] = Form.useForm();

    const functionConfig = currentValue;
    const normalizedFunctionConfig = typeof functionConfig === 'object' && functionConfig?.type === 'function'
        ? functionConfig
        : {
            type: 'function',
            params: [],
            body: typeof functionConfig === 'string' ? functionConfig : ''
        };

    functionForm.setFieldsValue({
        params: normalizedFunctionConfig.params || [],
        body: normalizedFunctionConfig.body || ''
    });

    return (
        <Form
            form={functionForm}
            layout="vertical"
            scrollToFirstError={{ block: 'end', focus: true }}
            initialValues={{
                params: normalizedFunctionConfig.params || [],
                body: normalizedFunctionConfig.body || ''
            }}
            onValuesChange={(changedValues, allValues) => {
                handleComponentPropChange(propKey, {
                    type: 'function',
                    params: [...allValues.params] || ["param"],
                    body: allValues.body || ""
                } as FunctionConfig);
            }}
        >
            <FormItem
                label={<span className="text-sm text-gray-400">参数</span>}
                name="params"
            >
                <Select
                    mode="tags"
                    style={{ width: '100%' }}
                    tokenSeparators={[',']}
                    size="small"
                />
            </FormItem>
            <FormItem
                label={<span className="text-sm text-gray-400">脚本</span>}
                name="body"
            >
                <Input.TextArea
                    placeholder={propConfig.description}
                    style={{ width: '100%' }}
                    size="small"
                    rows={3}
                />
            </FormItem>
        </Form>
    );
};

// 提取组件配置组件
const ComponentConfigComponent: React.FC<{
    isInitial: boolean;
    propKey: string;
    currentValue: any;
    handleComponentPropChange: (propKey: string, value: any) => void;
    propConfig: ComponentPropConfig;
}> = ({isInitial=false, propKey, currentValue, handleComponentPropChange, propConfig }) => {
    const [componentForm] = Form.useForm();

    const componentConfigPropsEditorRef = useRef<JsonKeyValueEditorRef>(null);


    const componentConfig = currentValue;
    const normalizedComponentConfig = typeof componentConfig === 'object' && componentConfig?.type === 'component'
        ? componentConfig
        : {
            type: 'component',
            name: '',
            props: {}
        };



    componentForm.setFieldsValue({
        name: normalizedComponentConfig.name || '',
        props: normalizedComponentConfig.props || {}
    });

    if(componentConfigPropsEditorRef.current && isInitial) {
        componentConfigPropsEditorRef.current.syncValueToPairs(componentForm.getFieldValue('props') || {});
    }


    return (
        <Form
            form={componentForm}
            layout="vertical"
            scrollToFirstError={{ block: 'end', focus: true }}
            initialValues={{
                name: normalizedComponentConfig.name || '',
                props: normalizedComponentConfig.props || {}
            }}
            onValuesChange={(changedValues, allValues) => {
                handleComponentPropChange(propKey, {
                    type: 'component',
                    name: allValues.name || '',
                    props: allValues.props || {}
                } as ComponentConfig);
            }}
        >
            <FormItem
                label={<span className="text-sm text-gray-400">组件类型</span>}
                name="name">
                <Select
                    options={COMPONENT_OPTIONS}
                    style={{ width: '100%' }}
                    size="small"
                    placeholder="请选择组件类型"
                />
            </FormItem>
            <FormItem
                // label={<span className="text-sm text-gray-400">组件属性</span>}
                name="props">
                <JsonKeyValueEditor
                    ref={componentConfigPropsEditorRef}
                    name="props" addButtonText={'新增组件属性'} />
            </FormItem>
        </Form>
    );
};



// 字段配置
export interface FieldConfig {
    id: string;
    disabled?: boolean;
    fieldShowName: string;
    field: string;
    fieldType: string;
    fieldComponent: CommonCustomComponentProps | null;
}

// 字段配置项属性接口
interface FieldConfigItemProps {
    fieldConfigIndex: number; // 当前字段配置索引
    fieldConfig: FieldConfig; // 当前字段配置
    fieldConfigs: FieldConfig[]; // 所有字段配置
    setFieldConfigs: React.Dispatch<React.SetStateAction<FieldConfig[]>>; // 更新字段配置
}

export const FieldConfigItem: React.FC<FieldConfigItemProps> = ({
                                                             fieldConfigIndex,
                                                             fieldConfig,
                                                             fieldConfigs,
                                                             setFieldConfigs
                                                         }) => {

    // 更新条件字段 - 添加明确的返回类型
    const updateFieldConfigAttribute = (
        attributeKey: keyof FieldConfig,
        attributeValue: any,
        targetFieldConfigs: FieldConfig[] = fieldConfigs
    ): (FieldConfig | {
        id: string;
        disabled?: boolean;
        fieldShowName: string;
        field: string;
        fieldType: string;
        fieldComponent: CommonCustomComponentProps | null;
    })[] => {
        return targetFieldConfigs.map((item) => {
            if (item.id !== fieldConfig.id) {
                return item;
            } else {
                return {...item, [attributeKey]: attributeValue};
            }
        });
    };

    // 处理条件更新
    const handleFieldConfigAttributeChange = (attributeKey: keyof FieldConfig, attributeValue: any) => {
        const updatedFieldConfigs = updateFieldConfigAttribute(attributeKey, attributeValue);
        setFieldConfigs(updatedFieldConfigs);
    };

    // 删除条件 - 添加明确的返回类型
    const removeFieldConfig = (targetFieldConfigs: FieldConfig[] = fieldConfigs): FieldConfig[] => {
        return targetFieldConfigs.filter((item) => {
            return item.id !== fieldConfig.id;
        });
    };

    // 处理条件删除
    const handleRemoveOperation = () => {
        const updatedFieldConfigs = removeFieldConfig();
        setFieldConfigs(updatedFieldConfigs);
    };




    // 确保fieldComponent有默认值
    const getFieldComponent = () => {
        if (!fieldConfig.fieldComponent) {
            // 如果fieldComponent为null，创建一个默认的
            return {
                componentKey: `component_${fieldConfig.id}`,
                componentType: 'Input',
                componentName: fieldConfig.field,
                componentLabel: fieldConfig.fieldShowName,
                componentProps: {},
                componentFormItemProps: {}
            };
        }
        return fieldConfig.fieldComponent;
    };

    // 更新fieldComponent
    const updateFieldComponent = (updates: Partial<CommonCustomComponentProps>) => {
        const currentComponent = getFieldComponent();
        handleFieldConfigAttributeChange('fieldComponent', {
            ...currentComponent,
            ...updates
        });
    };

    // 处理组件类型变更
    const handleComponentTypeChange = (value: string) => {
        updateFieldComponent({
            componentType: value,
            componentProps: {}, // 重置属性
            componentName: fieldConfig.field, // 确保componentName与field一致
            componentLabel: fieldConfig.fieldShowName // 确保componentLabel与fieldShowName一致
        });
    };

    // 处理组件属性变更
    const handleComponentPropChange = (propKey: string, value: any) => {
        const currentComponent = getFieldComponent();
        const currentProps = currentComponent.componentProps || {};

        // // 确保函数属性是FunctionConfig对象格式
        // if (value && typeof value === 'string' && getCurrentComponentProps()[propKey]?.type === 'function') {
        //     value = {
        //         type: 'function',
        //         params: ['e'], // 默认参数，可以根据实际情况调整
        //         body: value
        //     } as FunctionConfig;
        // }

        setIsJsonChanged(false);

        updateFieldComponent({
            componentProps: {
                ...currentProps,
                [propKey]: value
            }
        });
    };

    // 处理组件属性JSON变更
    const handleComponentPropsJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const jsonValue = e.target.value;
        try {
            if (jsonValue) {
                const parsedProps = customJsonParse(jsonValue);
                updateFieldComponent({
                    componentProps: parsedProps
                });
            }
        } catch (error) {
            // 输入无效JSON时不更新
            console.error('组件属性JSON解析失败:', error);
        }
    };

    // 获取当前组件类型
    const getCurrentComponentType = () => {
        const currentComponent = getFieldComponent();
        return currentComponent.componentType;
    };

    // 获取当前组件的属性配置
    const getCurrentComponentProps = () => {
        const currentComponent = getFieldComponent();
        return ComponentPropsMap[currentComponent.componentType || 'Input'] || {};
    };

    // 获取当前组件的属性值
    const getCurrentPropValue = (propKey: string) => {
        const currentComponent = getFieldComponent();
        // 添加类型断言，将componentProps转换为Record<string, any>
        return (currentComponent.componentProps as Record<string, any>)?.[propKey];
    };


    // 渲染属性配置项
    const renderPropConfigItem = (propKey: string, propConfig: ComponentPropConfig) => {
        const currentValue = getCurrentPropValue(propKey);

        // 根据属性类型渲染不同的输入控件
        const renderInputControl = () => {
            switch (propConfig.type) {
                case 'boolean':
                    return (
                        <Switch
                            checked={currentValue || propConfig.defaultValue || false}
                            onChange={(checked) => handleComponentPropChange(propKey, checked)}
                            size="small"
                        />
                    );
                case 'number':
                    return (
                        <InputNumber
                            value={currentValue || propConfig.defaultValue}
                            onChange={(value) => handleComponentPropChange(propKey, value)}
                            style={{ width: '100%' }}
                            size="small"
                        />
                    );
                case 'string':
                    return (
                        <Input
                            value={currentValue || propConfig.defaultValue}
                            onChange={(e) => handleComponentPropChange(propKey, e.target.value)}
                            placeholder={propConfig.description}
                            style={{ width: '100%' }}
                            size="small"
                        />
                    );
                case 'array':
                case 'object':
                    return (
                        <>
                            <Input.TextArea
                                value={customJsonStringify(currentValue || propConfig.defaultValue || {})}
                                onChange={(e) => {
                                    try {
                                        const parsedValue = customJsonParse(e.target.value);
                                        handleComponentPropChange(propKey, parsedValue);
                                    } catch (error) {
                                        // 输入无效JSON时不更新
                                        console.error('组件属性JSON解析失败:', error);
                                    }
                                }}
                                placeholder={propConfig.description}
                                style={{ width: '100%' }}
                                size="small"
                                rows={2}
                            />
                        </>
                    );
                case 'function':
                    return (
                        <FunctionConfigComponent
                            propKey={propKey}
                            currentValue={currentValue}
                            handleComponentPropChange={handleComponentPropChange}
                            propConfig={propConfig}
                        />
                    );
                case 'component':
                    return (
                        <ComponentConfigComponent
                            isInitial={isJsonChanged}
                            propKey={propKey}
                            currentValue={currentValue}
                            handleComponentPropChange={handleComponentPropChange}
                            propConfig={propConfig}
                        />
                    );
                default:
                    return (
                        <Input
                            value={currentValue || propConfig.defaultValue}
                            onChange={(e) => handleComponentPropChange(propKey, e.target.value)}
                            placeholder={propConfig.description}
                            style={{ width: '100%' }}
                            size="small"
                        />
                    );
            }
        };

        return (
            <div key={propKey} className="mb-2 flex items-center">
                <div className="w-24 text-sm text-gray-600">{propConfig.label}</div>
                <div className="flex-1">{renderInputControl()}</div>
                {propConfig.description && (
                    <div className="w-32 text-xs text-gray-500 ml-2">{propConfig.description}</div>
                )}
            </div>
        );
    };

    // 自定义JSON序列化函数，处理函数类型的属性
    const customJsonStringify = (obj: any): string => {
        return JSON.stringify(obj, (key, value) => {
            // if (typeof value === 'function') {
            //     // 将函数转换为字符串形式，添加特殊标记以便解析
            //     return `__FUNCTION__${value.toString()}__FUNCTION__`;
            // }
            // // 处理FunctionConfig对象
            // if (typeof value === 'object' && value !== null && value.type === 'function') {
            //     // 将FunctionConfig对象转换为可解析的字符串形式
            //     return `__FUNCTION_CONFIG__${JSON.stringify(value)}__FUNCTION_CONFIG__`;
            // }
            // // 处理React元素
            // if (typeof value === 'object' && value !== null && value.$$typeof === Symbol.for('react.element')) {
            //     // 将React元素转换为字符串描述
            //     return `__REACT_ELEMENT__${value.type}__REACT_ELEMENT__`;
            // }
            return value;
        }, 2);
    };

    // 自定义JSON解析函数，将特殊标记的字符串转换回函数
    // const customJsonParse = (str: string): any => {
    //     try {
    //         return JSON.parse(str, (key, value) => {
    //             if (typeof value === 'string') {
    //                 // 处理函数类型
    //                 if (value.startsWith('__FUNCTION__') && value.endsWith('__FUNCTION__')) {
    //                     const functionStr = value.slice(12, -12);
    //                     // 使用Function构造函数恢复函数，注意安全风险
    //                     // 实际项目中应该添加更严格的安全检查
    //                     return new Function(`return ${functionStr}`)();
    //                 }
    //                 // 处理React元素
    //                 if (value.startsWith('__REACT_ELEMENT__') && value.endsWith('__REACT_ELEMENT__')) {
    //                     // 这里简化处理，实际项目中可能需要更复杂的恢复逻辑
    //                     const elementType = value.slice(16, -16);
    //                     console.warn(`无法完全恢复React元素: ${elementType}，请手动重新配置`);
    //                     return null;
    //                 }
    //             }
    //             return value;
    //         });
    //     } catch (error) {
    //         console.error('JSON解析失败:', error);
    //         throw error;
    //     }
    // };
    // 自定义JSON解析函数，将特殊标记的字符串转换回函数
    const customJsonParse = (str: string): any => {
        try {
            return JSON.parse(str, (key, value) => {
                // if (typeof value === 'string') {
                //     // 处理FunctionConfig对象
                //     if (value.startsWith('__FUNCTION_CONFIG__') && value.endsWith('__FUNCTION_CONFIG__')) {
                //         const configStr = value.slice(18, -18);
                //         return JSON.parse(configStr);
                //     }
                //     // 处理函数类型
                //     if (value.startsWith('__FUNCTION__') && value.endsWith('__FUNCTION__')) {
                //         const functionStr = value.slice(12, -12);
                //         // 使用Function构造函数恢复函数，注意安全风险
                //         // 实际项目中应该添加更严格的安全检查
                //         return new Function(`return ${functionStr}`)();
                //     }
                //     // 处理用户直接输入的函数字符串
                //     const functionRegex = /^(?:\s*(?:function|=>|\()|async\s+function|(?:\(.*\)\s*=>))/;
                //     if (functionRegex.test(value)) {
                //         try {
                //             return new Function(`return ${value}`)();
                //         } catch (e) {
                //             console.warn('无法解析为函数的字符串:', value);
                //             return value;
                //         }
                //     }
                //     // 处理React元素
                //     if (value.startsWith('__REACT_ELEMENT__') && value.endsWith('__REACT_ELEMENT__')) {
                //         // 这里简化处理，实际项目中可能需要更复杂的恢复逻辑
                //         const elementType = value.slice(16, -16);
                //         console.warn(`无法完全恢复React元素: ${elementType}，请手动重新配置`);
                //         return null;
                //     }
                // }
                return value;
            });
        } catch (error) {
            console.error('JSON解析失败:', error);
            throw error;
        }
    };

    // 获取当前组件属性的JSON字符串
    const getComponentPropsJson = () => {
        const currentComponent = getFieldComponent();
        // return currentComponent.componentProps
        //     ? customJsonStringify(currentComponent.componentProps)
        //     : '';


        return currentComponent.componentProps
            ? serialize(currentComponent.componentProps, {
                unsafe: true, // 核心配置：开启 unsafe 模式
                space: 2 // 可选：格式化输出，便于查看
            })
            : '';
    };



    const [componentPropsJson, setComponentPropsJson] = useState('');

    const [isJsonChanged, setIsJsonChanged] = useState(false);

    const handleComponentPropsChange = () => {
        try {

            // const testData = {
            //     fn: () => { console.log('hello serialize-javascript'); }, // 函数
            //     reg: /test-unsafe/gi, // 正则
            //     date: new Date('2026-01-01'), // 日期
            //     nested: {
            //         asyncFn: async () => { return 'async function'; } // 异步函数
            //     }
            // };
            //
            // // 开启 unsafe 模式：传入 { unsafe: true }
            // const serialized = serialize(testData, {
            //     // unsafe: true, // 核心配置：开启 unsafe 模式
            //     space: 2 // 可选：格式化输出，便于查看
            // });
            // console.log('serialized', serialized);
            //
            // const deserialized = eval(`(${serialized})`);
            // console.log('deserialized', deserialized);

            setIsJsonChanged(true);
            // const parsedProps = customJsonParse(componentPropsJson);
            const parsedProps = eval(`(${componentPropsJson})`);
            console.log('parsedProps', parsedProps);
            updateFieldComponent({
                componentProps: parsedProps
            });

        } catch (error) {
            // 输入无效JSON时不更新
            console.error('组件属性JSON解析失败:', error);
        }
    };

    return (
        <div>
            {/* 条件项 */}
            <div
                key={fieldConfig.id}
                style={{
                    marginBottom: '12px',
                    padding: '12px',
                    borderRadius: '8px',
                    border: `1px solid rgb(24, 144, 255)`,
                    backgroundColor: "rgb(240, 248, 255)",
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                    transition: 'all 0.3s ease',
                }}
            >

                <Row style={{ width: '100%'}}>

                    <Col span={1}>
                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>No</span>}
                        >
                            {fieldConfigIndex+1}
                        </Form.Item>

                    </Col>

                    <Col span={5}>
                        {/* 字段显示名称 */}
                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>字段名称</span>}
                        >
                            <Input
                                value={fieldConfig.fieldShowName}
                                onChange={(e) => handleFieldConfigAttributeChange('fieldShowName', e.target.value)}
                                placeholder={'输入字段名称'}
                                style={{ width: '100%' }}
                                disabled={fieldConfig.disabled}
                                size="small"
                            />
                        </Form.Item>

                    </Col>

                    <Col span={5}>
                        {/* 字段 */}
                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>字段</span>}
                        >
                            <Input
                                value={fieldConfig.field}
                                onChange={(e) => handleFieldConfigAttributeChange('field', e.target.value)}
                                placeholder={'请输入字段'}
                                style={{ width: '100%' }}
                                disabled={fieldConfig.disabled}
                                size="small"
                            />
                        </Form.Item>

                    </Col>

                    <Col span={5}>
                        {/* 字段类型 */}
                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>字段类型</span>}
                        >
                            <Select
                                value={fieldConfig.fieldType}
                                onChange={(value) => handleFieldConfigAttributeChange('fieldType', value)}
                                options={FIELD_TYPE_OPTIONS}
                                style={{ width: '100%' }}
                                disabled={fieldConfig.disabled}
                                size="small"
                                placeholder="字段类型"
                                filterOption={(input, option) => {
                                    if (!option) return false;
                                    return (
                                        option.label.toLowerCase().includes(input.toLowerCase()) ||
                                        option.value.toLowerCase().includes(input.toLowerCase())
                                    );
                                }}
                            />
                        </Form.Item>

                    </Col>

                    <Col span={6}>
                        {/* 字段组件 */}
                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>字段组件</span>}
                        >
                            <Select
                                value={getCurrentComponentType()}
                                onChange={handleComponentTypeChange}
                                options={COMPONENT_OPTIONS}
                                style={{ width: '80%' }}
                                disabled={fieldConfig.disabled}
                                size="small"
                                placeholder="请选择组件类型"
                            />


                            <Popover placement="rightTop"
                                     trigger="click"
                                     content={
                                         <div>
                                             {/* 组件预览 */}
                                             <div className="mb-3">
                                                 <label className="block text-sm font-medium text-gray-700 mb-1">
                                                     组件预览
                                                 </label>
                                                 <div className="p-4 border rounded bg-white shadow-sm">
                                                     {fieldConfig.fieldComponent ? (
                                                         <CommonCustomComponent
                                                             componentKey={fieldConfig.fieldComponent.componentKey || `preview_${fieldConfig.id}`}
                                                             componentType={fieldConfig.fieldComponent.componentType || 'Input'}
                                                             componentName={fieldConfig.fieldComponent.componentName || fieldConfig.field}
                                                             componentLabel={fieldConfig.fieldComponent.componentLabel || fieldConfig.fieldShowName}
                                                             componentProps={fieldConfig.fieldComponent?.componentProps || {}}
                                                             componentFormItemProps={{
                                                                 labelCol: { span: 0 }, // 隐藏表单标签，使预览更简洁
                                                                 wrapperCol: { span: 24 }
                                                             }}
                                                         />
                                                     ) : (
                                                         <div className="flex items-center justify-center h-32 text-gray-400 border-dashed border-2 border-gray-200 rounded">
                                                             <span>请选择组件类型并配置属性</span>
                                                         </div>
                                                     )}
                                                 </div>
                                             </div>
                                         </div>
                                     }
                            >
                                <Button
                                    type="primary"
                                    size="small"
                                    style={{ width: '20%', marginLeft: 'auto' }}
                                >
                                    预览
                                </Button>
                            </Popover>
                        </Form.Item>

                    </Col>



                    <Col span={1} offset={1}>

                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>Do</span>}
                        >
                            {/* 删除按钮 */}
                            <Button
                                type="text"
                                danger
                                icon={<MinusOutlined />}
                                onClick={handleRemoveOperation}
                                size="small"
                                style={{  color: '#ea1c1c', borderColor: '#ea1c1c', marginLeft: 'auto' }}
                                title="删除字段"
                            >
                            </Button>
                        </Form.Item>

                    </Col>
                </Row>

                <Row style={{ width: '100%'}} gutter={[12, 12]}>
                    {/* 组件基础属性配置 */}
                    <Col span={12}>
                        <div className="mb-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                组件基础属性
                            </label>
                            <div className="p-2 border rounded bg-gray-50">
                                {Object.entries(getCurrentComponentProps()).map(([propKey, propConfig]) =>
                                    renderPropConfigItem(propKey, propConfig)
                                )}
                            </div>
                        </div>
                    </Col>

                    {/* 组件属性JSON配置 */}
                    <Col span={12}>
                        <div className="mb-3">
                            <Row>
                                <Col span={12}>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        组件属性JSON配置（高级）
                                    </label>
                                </Col>
                                <Col span={12} className="text-right">
                                    <Button
                                        color="green" variant="dashed"
                                        size="small"
                                        onClick={() => setComponentPropsJson(getComponentPropsJson())}
                                    >
                                        获取基础属性
                                    </Button>
                                    <Button
                                        color="primary" variant="dashed"
                                        size="small"
                                        onClick={() => handleComponentPropsChange()}
                                    >
                                        作用组件属性
                                    </Button>
                                </Col>
                            </Row>
                            <Input.TextArea
                                value={componentPropsJson}
                                onChange={(e) => setComponentPropsJson(e.target.value)}
                                placeholder='{"placeholder": "请输入", "disabled": false}'
                                style={{ fontFamily: 'monospace', fontSize: '12px' }}
                                rows={10}
                                size="small"
                                disabled={fieldConfig.disabled}
                            />
                            <div className="text-xs text-gray-500 mt-1">
                                输入JSON格式的组件属性后点击作用按钮，会覆盖基础属性配置
                            </div>
                        </div>
                    </Col>


                </Row>




            </div>

        </div>
    );
};




