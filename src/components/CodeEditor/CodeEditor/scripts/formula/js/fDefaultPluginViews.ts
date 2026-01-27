import {ModalInputValuesProps} from "../../../widgets/ModalInputValues";

const fDefaultPluginViews: ModalInputValuesProps[] = [
    {
        "pluginKey":"getUserInfoByWorkNoOrName",
        "pluginName":"获取人员信息",
        "components":[
            {
                componentKey: "aaa",
                componentType: "Input",
                componentName: "username",
                componentLabel: "用户名",
                componentProps: {
                    placeholder: "请输入用户名"
                },
                componentFormItemProps: {
                    rules: [
                        { required: true, message: "请选择选项" }
                    ]
                }
            },
            {
                componentKey: "bbb",
                componentType: "Select",
                componentName: "options",
                componentLabel: "选项",
                componentProps: {
                    options: [
                        { label: "选项1", value: "1" },
                        { label: "选项2", value: "2" }
                    ],
                },
            },
            {
                componentKey: "ccc",
                componentType: "DatePicker",
                componentName: "date",
                componentLabel: "日期",
                componentProps: {
                    placeholder: "请选择日期",
                    format: "YYYY-MM-DD",
                    showTime: true
                }
            }
        ]
    },
    {
        "pluginKey":"getJSONAttr",
        "pluginName":"获取JSON属性值",
        "components":[
            {
                componentKey: "username",
                componentType: "Input",
                componentName: "username",
                componentLabel: "用户名",
                componentProps: {
                    placeholder: "请输入用户名"
                }
            },
            {
                componentKey: "options",
                componentType: "Select",
                componentName: "options",
                componentLabel: "选项",
                componentProps: {
                    options: [
                        { label: "选项1", value: "1" },
                        { label: "选项2", value: "2" }
                    ]
                }
            },
        ]
    }
];

/**
 * 根据插件键获取默认插件视图配置
 * @param pluginKey 插件键
 * @returns 默认视图配置
 */
export function getModalInputValuesPropsByPluginKey(pluginKey: string): ModalInputValuesProps{
    return fDefaultPluginViews.find((item) => item.pluginKey === pluginKey) || {} as ModalInputValuesProps;
}


