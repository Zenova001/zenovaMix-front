import React, {Suspense, useEffect, useRef, useState} from 'react';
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
import {getModalInputValuesPropsByPluginKey} from "../scripts/formula/js/fDefaultPluginViews";
import CommonCustomComponent, {CommonCustomComponentProps} from "../../CustomComponent/views/CommonCustomComponent";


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
};

export interface ModalInputValuesComponentProps {
    componentType: string;
    componentName: string;
    componentLabel: string;
    componentProps?: Partial<React.ComponentProps<typeof Cascader | typeof Checkbox | typeof ColorPicker | typeof DatePicker | typeof TimePicker | typeof Input | typeof InputNumber | typeof Mentions | typeof Radio | typeof Rate | typeof Select | typeof Slider | typeof Switch | typeof Transfer | typeof Tree | typeof TreeSelect | typeof Upload  >>;
    componentFormItemProps?: Partial<React.ComponentProps<typeof Form.Item>>;
}

export interface ModalInputValuesProps {
    // Add props here if needed
    pluginKey: string;
    pluginName: string;
    pluginValue?: Record<string, any>;
    onFinish?: (values: Record<string, any>) => void;
    components?: CommonCustomComponentProps[];
}

const ModalInputValues: React.FC<ModalInputValuesProps> = (mivProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const formRef = useRef<FormInstance>(null);
    const [mivComponents, setMivComponents] = useState<CommonCustomComponentProps[]>([]);

    const [formFieldErrorInfo, setFormFieldErrorInfo] = useState<Record<string, any>>({});
    const [hasFormFiledError, setHasFormFiledError] = useState<boolean>(false);


    const showModal = () => {
        if (mivProps?.components){
            setMivComponents(mivProps?.components);
        }else if (mivProps?.pluginKey){
            setMivComponents(getModalInputValuesPropsByPluginKey(mivProps?.pluginKey)?.components?? []);
        }
        setIsModalOpen(true);
    };

    const handleOk = () => {
        // 提交表单
        formRef.current?.submit();
        validateFields();
        setIsModalOpen(false);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const validateFields = () => {
        formRef.current?.validateFields().then(values => {
            console.log('表单验证成功：', values);
            setHasFormFiledError(false);
            mivProps?.onFinish?.(values);
        }).catch(error => {
            setFormFieldErrorInfo(error);
            setHasFormFiledError(true);
            console.log('表单验证失败：', error);
        });
    };

    // // 添加 useEffect 来监听依赖变化
    // useEffect(() => {
    //     if (isModalOpen) {
    //         if (mivProps?.components) {
    //             setMivComponents(mivProps.components);
    //         } else if (mivProps?.pluginTag) {
    //             console.log("mivComponents", getModalInputValuesPropsByPluginTag(mivProps.pluginTag));
    //             setMivComponents(getModalInputValuesPropsByPluginTag(mivProps.pluginTag)?.components ?? []);
    //             console.log("mivComponents", mivComponents);
    //         }
    //     }
    // }, [isModalOpen, mivProps?.components, mivProps?.pluginTag]);


    return (
        <>

            <Badge dot={hasFormFiledError}>
                <Button
                    size="small"
                    color="primary"
                    variant="dashed"
                    icon={<EditOutlined/>}
                    style={{
                        height: '20px',
                        fontSize: '12px',
                        padding: '0 7px'
                    }}
                    onClick={showModal}>
                    {mivProps?.pluginName?? "输入参数"}
                </Button>
            </Badge>
            <Modal
                title={mivProps?.pluginName?? "输入参数"}
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                okText={"确定"}
                cancelText={"取消"}
            >

                <Form
                    ref={formRef}
                    layout="vertical"
                    className={"overflow-auto max-h-[50vh]"}
                    scrollToFirstError={{ block: 'end', focus: true }}
                    initialValues={mivProps?.pluginValue}
                    onFinish={(values) => {
                        console.log('allFields', values);
                        mivProps?.onFinish?.(values);
                    }}
                >
                    {
                        mivComponents?.map((component, index) => {
                            // let componentType = component.componentType;
                            // let Component = ComponentMap[componentType];
                            //
                            // const ComponentName = component.componentName;
                            // const ComponentLabel = component.componentLabel;
                            // const ComponentProps = component.componentProps;
                            // const ComponentFormItemProps = component.componentFormItemProps;
                            // return (
                            //     <Form.Item
                            //         key={index}
                            //         name={ComponentName}
                            //         label={ComponentLabel}
                            //         {...ComponentFormItemProps}
                            //     >
                            //         {/*<Component {...ComponentProps} />*/}
                            //         {/* 使用 React.createElement 避免 TS2604 */}
                            //         {Component && React.createElement(Component, {...ComponentProps})}
                            //     </Form.Item>
                            // )

                            return (
                                <CommonCustomComponent
                                    key={index}
                                    componentKey={component.componentKey}
                                    componentType={component.componentType}
                                    componentName={component.componentName}
                                    componentLabel={component.componentLabel}
                                    componentProps={component.componentProps}
                                    componentFormItemProps={component.componentFormItemProps}
                                    context={{
                                        formRef: formRef,
                                        formFieldErrorInfo: formFieldErrorInfo,
                                        setFormFieldErrorInfo: setFormFieldErrorInfo,
                                        hasFormFiledError: hasFormFiledError,
                                    }}
                                />
                            )

                        })

                    }
                </Form>
            </Modal>
        </>
    );
};

export default ModalInputValues;