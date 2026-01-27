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
import React, {forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState} from "react";
import serialize from 'serialize-javascript';
import {v4 as uuidv4} from "uuid";
import JsonEditor, {JsonEditorRef} from "./JsonEditor";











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



// // 提取函数配置组件
// const FunctionConfigComponent: React.FC<{
//     propKey: string;
//     currentValue: any;
//     handleComponentPropChange: (propKey: string, value: any) => void;
//     propConfig: ComponentPropConfig;
// }> = ({ propKey, currentValue, handleComponentPropChange, propConfig }) => {
//     const [functionForm] = Form.useForm();
//
//     const functionConfig = currentValue;
//     const normalizedFunctionConfig = typeof functionConfig === 'object' && functionConfig?.type === 'function'
//         ? functionConfig
//         : {
//             type: 'function',
//             params: [],
//             body: typeof functionConfig === 'string' ? functionConfig : ''
//         };
//
//     functionForm.setFieldsValue({
//         params: normalizedFunctionConfig.params || [],
//         body: normalizedFunctionConfig.body || ''
//     });
//
//     return (
//         <Form
//             form={functionForm}
//             layout="vertical"
//             scrollToFirstError={{ block: 'end', focus: true }}
//             initialValues={{
//                 params: normalizedFunctionConfig.params || [],
//                 body: normalizedFunctionConfig.body || ''
//             }}
//             onValuesChange={(changedValues, allValues) => {
//                 handleComponentPropChange(propKey, {
//                     type: 'function',
//                     params: [...allValues.params] || ["param"],
//                     body: allValues.body || ""
//                 } as FunctionConfig);
//             }}
//         >
//             <FormItem
//                 label={<span className="text-sm text-gray-400">参数</span>}
//                 name="params"
//             >
//                 <Select
//                     mode="tags"
//                     style={{ width: '100%' }}
//                     tokenSeparators={[',']}
//                     size="small"
//                 />
//             </FormItem>
//             <FormItem
//                 label={<span className="text-sm text-gray-400">脚本</span>}
//                 name="body"
//             >
//                 <Input.TextArea
//                     placeholder={propConfig.description}
//                     style={{ width: '100%' }}
//                     size="small"
//                     rows={3}
//                 />
//             </FormItem>
//         </Form>
//     );
// };


// 提取函数配置组件
// 提取函数配置组件
const FunctionConfigComponent: React.FC<{
    propKey: string;
    currentValue: any;
    handleComponentPropChange: (propKey: string, value: any) => void;
    propConfig: ComponentPropConfig;
}> = ({ propKey, currentValue, handleComponentPropChange, propConfig }) => {

    const functionConfig = currentValue;
    const normalizedFunctionConfig = typeof functionConfig === 'object' && functionConfig?.type === 'function'
        ? functionConfig
        : {
            type: 'function',
            params: [],
            body: typeof functionConfig === 'string' ? functionConfig : ''
        };

    const [params, setParams] = useState(normalizedFunctionConfig.params || []);
    const [body, setBody] = useState(normalizedFunctionConfig.body || '');

    useEffect(() => {
        // 当 currentValue 发生变化时，更新本地状态
        const updatedConfig = typeof currentValue === 'object' && currentValue?.type === 'function'
            ? currentValue
            : {
                type: 'function',
                params: [],
                body: typeof currentValue === 'string' ? currentValue : ''
            };
        setParams(updatedConfig.params || []);
        setBody(updatedConfig.body || '');
    }, [currentValue]);

    return (
        <div
            onKeyPress={(e) => {
                // 阻止回车键触发表单提交
                if (e.key === 'Enter') {
                    e.preventDefault();
                }
            }}
        >
            <Form.Item
                label={<span className="text-sm text-gray-400">参数</span>}
            >
                <Select
                    mode="tags"
                    style={{ width: '100%' }}
                    tokenSeparators={[',']}
                    size="small"
                    value={params}
                    onChange={(value) => {
                        setParams(value);
                        handleComponentPropChange(propKey, {
                            type: 'function',
                            params: value || ["param"],
                            body: body
                        } as FunctionConfig);
                    }}
                />
            </Form.Item>
            <Form.Item
                label={<span className="text-sm text-gray-400">脚本</span>}
            >
                <Input.TextArea
                    placeholder={propConfig.description}
                    style={{ width: '100%' }}
                    size="small"
                    rows={3}
                    value={body}
                    onChange={(e) => {
                        const newBody = e.target.value;
                        setBody(newBody);
                        handleComponentPropChange(propKey, {
                            type: 'function',
                            params: params,
                            body: newBody
                        } as FunctionConfig);
                    }}
                />
            </Form.Item>
        </div>
    );
};




// // 提取组件配置组件
// const ComponentConfigComponent: React.FC<{
//     isInitial: boolean;
//     propKey: string;
//     currentValue: any;
//     handleComponentPropChange: (propKey: string, value: any) => void;
//     propConfig: ComponentPropConfig;
// }> = ({isInitial=false, propKey, currentValue, handleComponentPropChange, propConfig }) => {
//     const [componentForm] = Form.useForm();
//
//     const componentConfigPropsEditorRef = useRef<JsonEditorRef>(null);
//
//
//     const componentConfig = currentValue;
//     const normalizedComponentConfig = typeof componentConfig === 'object' && componentConfig?.type === 'component'
//         ? componentConfig
//         : {
//             type: 'component',
//             name: '',
//             props: {}
//         };
//
//
//
//     componentForm.setFieldsValue({
//         name: normalizedComponentConfig.name || '',
//         props: normalizedComponentConfig.props || {}
//     });
//
//     if(componentConfigPropsEditorRef.current && isInitial) {
//         componentConfigPropsEditorRef.current.syncValueToJsonEditor(componentForm.getFieldValue('props') || {});
//     }
//
//
//     return (
//         <Form
//             form={componentForm}
//             layout="vertical"
//             scrollToFirstError={{ block: 'end', focus: true }}
//             initialValues={{
//                 name: normalizedComponentConfig.name || '',
//                 props: normalizedComponentConfig.props || {}
//             }}
//             onValuesChange={(changedValues, allValues) => {
//                 handleComponentPropChange(propKey, {
//                     type: 'component',
//                     name: allValues.name || '',
//                     props: allValues.props || {}
//                 } as ComponentConfig);
//             }}
//         >
//             <FormItem
//                 label={<span className="text-sm text-gray-400">组件类型</span>}
//                 name="name">
//                 <Select
//                     options={COMPONENT_OPTIONS}
//                     style={{ width: '100%' }}
//                     size="small"
//                     placeholder="请选择组件类型"
//                 />
//             </FormItem>
//             <FormItem
//                 // label={<span className="text-sm text-gray-400">组件属性</span>}
//                 name="props">
//                 <JsonEditor
//                     ref={componentConfigPropsEditorRef}
//                     setEditorValue={(value) => {
//                         console.log('value', value);
//                         componentForm.setFieldValue('props', value);
//                     }}
//                     name="props"
//                     addButtonText={'新增组件属性'}
//                 />
//             </FormItem>
//         </Form>
//     );
// };



// 提取组件配置组件
const ComponentConfigComponent: React.FC<{
    isInitial: boolean;
    propKey: string;
    currentValue: any;
    handleComponentPropChange: (propKey: string, value: any) => void;
    propConfig: ComponentPropConfig;
}> = ({ isInitial = false, propKey, currentValue, handleComponentPropChange, propConfig }) => {
    const componentConfigPropsEditorRef = useRef<JsonEditorRef>(null);

    const componentConfig = currentValue;
    const normalizedComponentConfig = typeof componentConfig === 'object' && componentConfig?.type === 'component'
        ? componentConfig
        : {
            type: 'component',
            name: '',
            props: {}
        };

    const [componentName, setComponentName] = useState(normalizedComponentConfig.name || '');
    const [componentProps, setComponentProps] = useState(normalizedComponentConfig.props || {});

    useEffect(() => {
        if (componentConfigPropsEditorRef.current && isInitial) {
            componentConfigPropsEditorRef.current.syncValueToJsonEditor(componentProps || {});
        }
    }, [componentProps, isInitial]);

    return (
        <div>
            <Form.Item
                label={<span className="text-sm text-gray-400">组件类型</span>}
                name={[propKey, 'name']}
            >
                <Select
                    options={COMPONENT_OPTIONS}
                    style={{ width: '100%' }}
                    size="small"
                    placeholder="请选择组件类型"
                    value={componentName}
                    onChange={(value) => {
                        setComponentName(value);
                        handleComponentPropChange(propKey, {
                            type: 'component',
                            name: value,
                            props: componentProps
                        } as ComponentConfig);
                    }}
                />
            </Form.Item>
            <Form.Item
                name={[propKey, 'props']}
            >
                <JsonEditor
                    ref={componentConfigPropsEditorRef}
                    setEditorValue={(value) => {
                        setComponentProps(value);
                        handleComponentPropChange(propKey, {
                            type: 'component',
                            name: componentName,
                            props: value
                        } as ComponentConfig);
                    }}
                    name={`${propKey}_props`}
                    addButtonText={'新增组件属性'}
                />
            </Form.Item>
        </div>
    );
};





// 字段配置项属性接口
interface CommonCustomComponentConfigProps {
    componentNo?: number;
    // commonCustomComponentProps?: CommonCustomComponentProps; // 自定义组件配置
    // setCommonCustomComponentProps: React.Dispatch<React.SetStateAction<CommonCustomComponentProps>>; // 更新自定义组件配置
    setCommonCustomComponentProps: (commonCustomComponentProps: CommonCustomComponentProps) => void;
    extendOperationsComponent?: React.ReactNode;
}

// 定义暴露给父组件的方法接口
export interface CommonCustomComponentConfigRef {
    setNewCommonCustomComponentProps: (commonCustomComponentProps: CommonCustomComponentProps) => void;
}

export const CommonCustomComponentConfig = forwardRef<CommonCustomComponentConfigRef,CommonCustomComponentConfigProps>(({
                                                             // commonCustomComponentProps,
                                                             componentNo,
                                                             setCommonCustomComponentProps,
                                                             extendOperationsComponent
                                                         }, ref) => {

    const componentKey = uuidv4();




    const [localCommonCustomComponentProps, setLocalCommonCustomComponentProps] = useState<CommonCustomComponentProps>();

    const setNewCommonCustomComponentProps = useCallback((commonCustomComponentProps: CommonCustomComponentProps) => {
        setLocalCommonCustomComponentProps(commonCustomComponentProps);
    }, [setLocalCommonCustomComponentProps]);

    // 暴露方法给父组件
    useImperativeHandle(ref, () => ({
        setNewCommonCustomComponentProps
    }), [localCommonCustomComponentProps]);

    const getCommonCustomComponentProps = () => {
        if (!localCommonCustomComponentProps) {
            // 如果localCommonCustomComponentProps为null，创建一个默认的 Input 组件
            return {
                componentKey: `component_${componentKey}`,
                componentType: 'Input',
                componentName: componentKey,
                componentLabel: "默认组件",
                componentProps: {},
                componentFormItemProps: {}
            };
        }
        return localCommonCustomComponentProps;
    };

    // 更新fieldComponent
    const updateFieldComponent = (updates: Partial<CommonCustomComponentProps>) => {
        const currentComponent = getCommonCustomComponentProps();
        setLocalCommonCustomComponentProps({
            ...currentComponent,
            ...updates
        });

        setCommonCustomComponentProps({
            ...currentComponent,
            ...updates
        });
    };

    // 处理组件类型变更
    const handleComponentTypeChange = (value: string) => {
        updateFieldComponent({
            componentType: value,
            componentProps: {}, // 重置属性
        });
    };

    // 处理组件属性变更
    const handleComponentPropChange = (propKey: string, value: any) => {
        const currentComponent = getCommonCustomComponentProps();
        const currentProps = (currentComponent.componentProps || {}) as Record<string, any>;
        // // 确保函数属性是FunctionConfig对象格式
        // if (value && typeof value === 'string' && getCurrentComponentProps()[propKey]?.type === 'function') {
        //     value = {
        //         type: 'function',
        //         params: ['e'], // 默认参数，可以根据实际情况调整
        //         body: value
        //     } as FunctionConfig;
        // }

        const cleanProps: Record<string, any> = {};

        // 只保留真正的组件属性
        Object.keys(currentProps).forEach(key => {
            if (!['componentKey', 'componentType', 'componentName', 'componentLabel', 'componentProps', 'componentFormItemProps'].includes(key)) {
                cleanProps[key] = currentProps[key];
            }
        });

        // 确保只更新 componentProps 中的指定属性
        const updatedProps = {
            ...cleanProps,
            [propKey]: value
        };


        setIsJsonChanged(false);

        // updateFieldComponent({
        //     componentProps: {
        //         // ...currentProps,
        //         [propKey]: value
        //     }
        // });
        updateFieldComponent({
            componentProps: updatedProps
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
        const currentComponent = getCommonCustomComponentProps();
        return currentComponent.componentType;
    };

    // 获取当前组件的属性配置
    const getCurrentComponentProps = () => {
        const currentComponent = getCommonCustomComponentProps();
        return ComponentPropsMap[currentComponent.componentType || 'Input'] || {};
    };

    // 获取当前组件的属性值
    const getCurrentPropValue = (propKey: string) => {
        const currentComponent = getCommonCustomComponentProps();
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
                        <>
                            <FunctionConfigComponent
                                propKey={propKey}
                                currentValue={currentValue}
                                handleComponentPropChange={handleComponentPropChange}
                                propConfig={propConfig}
                            />
                        </>
                    );
                case 'component':
                    return (
                        <>
                            <ComponentConfigComponent
                                isInitial={isJsonChanged}
                                propKey={propKey}
                                currentValue={currentValue}
                                handleComponentPropChange={handleComponentPropChange}
                                propConfig={propConfig}
                            />
                        </>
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
        const currentComponent = getCommonCustomComponentProps();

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
            setIsJsonChanged(true);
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

    const [isShowEditorView, setIsShowEditorView] = useState(false);

    return (
        <div>
            <div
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


                    {
                        componentNo && (
                            <Col span={2}>

                                <Form.Item
                                    label={<span className={'font-bold text-gray-600'}>No</span>}
                                >
                                    {componentNo}
                                </Form.Item>
                            </Col>
                        )
                    }

                    <Col span={componentNo?6:6}>
                        {/* 组件 */}
                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>组件</span>}
                        >
                            <Select
                                value={getCurrentComponentType()}
                                onChange={handleComponentTypeChange}
                                options={COMPONENT_OPTIONS}
                                style={{ width: '80%' }}
                                size="small"
                                placeholder="请选择组件类型"
                            />


                        </Form.Item>

                    </Col>

                    <Col span={componentNo?5:6}>
                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>映射键名</span>}
                        >
                            <Input
                                value={localCommonCustomComponentProps?.componentName}
                                onChange={(e) => updateFieldComponent({ componentName: e.target.value })}
                                style={{ width: '80%' }}
                                size="small"
                                placeholder="请输入映射键名"
                            />
                        </Form.Item>

                    </Col>

                    <Col span={componentNo?5:6}>
                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>显示标签</span>}
                        >
                            <Input
                                value={localCommonCustomComponentProps?.componentLabel}
                                onChange={(e) => updateFieldComponent({ componentLabel: e.target.value })}
                                style={{ width: '80%' }}
                                size="small"
                                placeholder="请输入显示标签"
                            />
                        </Form.Item>

                    </Col>

                    <Col span={componentNo?6:6}>
                        {/* 操作 */}
                        <Form.Item
                            label={<span className={'font-bold text-gray-600'}>操作</span>}
                        >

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
                                                     {localCommonCustomComponentProps ? (
                                                         <CommonCustomComponent
                                                             componentKey={localCommonCustomComponentProps.componentKey || `preview_${componentKey}`}
                                                             componentType={localCommonCustomComponentProps.componentType || 'Input'}
                                                             componentName={localCommonCustomComponentProps.componentName || componentKey}
                                                             componentLabel={localCommonCustomComponentProps.componentLabel || "默认组件"}
                                                             componentProps={localCommonCustomComponentProps.componentProps || {}}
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
                                    ghost={true}
                                    size="small"
                                    type="primary"
                                    style={{ width: '20%', marginLeft: 'auto', marginRight: '5px' }}
                                >
                                    预览
                                </Button>
                            </Popover>

                            <Button
                                ghost={true}
                                type={isShowEditorView?"dashed":"primary"}
                                size="small"
                                className={'text-blue-500'}
                                style={{ width: '20%', marginLeft: 'auto', marginRight: '5px' }}
                                onClick={() => {
                                    setIsShowEditorView(!isShowEditorView);
                                }}
                            >
                                编辑
                            </Button>

                            {extendOperationsComponent}
                        </Form.Item>

                    </Col>


                </Row>

                {
                    isShowEditorView ?
                    (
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
                                    />
                                    <div className="text-xs text-gray-500 mt-1">
                                        输入JSON格式的组件属性后点击作用按钮，会覆盖基础属性配置
                                    </div>
                                </div>
                            </Col>


                        </Row>
                    )
                    : (
                        <></>
                    )
                }


            </div>

        </div>
    );
});




