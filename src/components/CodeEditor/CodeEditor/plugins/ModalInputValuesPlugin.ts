import {
    Decoration,
    DecorationSet,
    EditorView,
    MatchDecorator, Rect,
    ViewPlugin,
    ViewUpdate,
    WidgetType
} from "@codemirror/view";
import {DropdownMultiSelect} from "../widgets/DropdownMultiSelect";

import { Button, Modal } from 'antd';
import EditOutlined from '@ant-design/icons/EditOutlined';
import ReactDOM from "react-dom/client";
import React from "react";
import ModalInputValues from "../widgets/ModalInputValues";




// $select#<s-config>{"selectType":"checkBox","placeholder":"请选择水果","countTip":"selected","width":200,"options":[{"value":"apple","label":"苹果"},{"value":"banana","label":"香蕉"},{"value":"cherry","label":"樱桃"},{"value":"grape","label":"葡萄"}]}</s-config><s-vals>["banana","cherry"]</s-vals>

// $select#<s-config>{"selectType":"radio","placeholder":"请选择水果","countTip":"selected","width":200,"options":[{"value":"apple","label":"苹果"},{"value":"banana","label":"香蕉"},{"value":"cherry","label":"樱桃"},{"value":"grape","label":"葡萄"}]}</s-config><s-vals>["banana","cherry"]</s-vals>

// $modalInputValues#<mi-tag>getUserInfoByWorkNoOrName</mi-tag><mi-name>获取人员信息</mi-name><mi-vals>{}</mi-vals>

// $modalInputValues#<mi-tag>getUserInfoByWorkNoOrName</mi-tag><mi-name>获取人员信息</mi-name><mi-vals>{"username":"22","options":"1","date":"2026-01-12T16:00:00.000Z"}</mi-vals>


// {
//     "pluginKey": "getUserInfoByWorkNoOrName",
//     "components": [
//         {
//             "componentType": "Input",
//             "componentName": "姓名",
//             "componentLabel": "姓名",
//             "componentProps": {
//                 "type": "textarea",
//                 "size": "small",
//                 "allowClear": true,
//             }
//         },
//         {
//             "componentType": "Input",
//             "componentName": "工号",
//             "componentLabel": "工号",
//             "componentProps": {
//                 "type": "textarea",
//                 "size": "small",
//                 "allowClear": true,
//             }
//         },
//         {
//             "componentType": "DatePicker",
//             "componentName": "入职时间",
//             "componentLabel": "入职时间",
//             "componentProps": {
//                 "placeholder": "请选择日期",
//                 "format": "YYYY-MM-DD",
//                 "showTime": true
//             }
//         },
//     ]
// }


function createPluginView(): HTMLElement {
    const container = document.createElement('div');
    const root = ReactDOM.createRoot(container);

    const buttonElement = React.createElement(Button, {
        type: "primary",
        onClick: () => {
            console.log('按钮被点击');
        }
    }, '选择值');

    root.render(buttonElement);
    return container;
}

function createPluginComponentViewB(): HTMLElement {
    const container = document.createElement('div');
    container.style.display = 'inline-block'; // 行内块显示
    const root = ReactDOM.createRoot(container);

    // 创建一个包含按钮和模态框的React组件
    const ModalComponent = () => {
        const [isModalOpen, setIsModalOpen] = React.useState(false);

        const showModal = () => {
            setIsModalOpen(true);
        };

        const handleOk = () => {
            setIsModalOpen(false);
        };

        const handleCancel = () => {
            setIsModalOpen(false);
        };

        return React.createElement('div', null,
            React.createElement(Button, {
                type: "primary",
                size: "small",
                color:"primary",
                icon: React.createElement(EditOutlined, null, null),
                variant:"dashed",
                style: {
                    height: '20px',
                    fontSize: '12px',
                    padding: '0 7px'
                },
                onClick: showModal
            }, '选择水果'),
            React.createElement(Modal, {
                    title: "Basic Modal",
                    open: isModalOpen,
                    onOk: handleOk,
                    onCancel: handleCancel
                },
                React.createElement('p', null, 'Some contents...'),
                React.createElement('p', null, 'Some contents...'),
                React.createElement('p', null, 'Some contents...')
            )
        );
    };

    root.render(React.createElement(ModalComponent));
    return container;
}

function createPluginComponentView(pluginKey: string, pluginName: string, pluginValue: Record<string, any>, onFinish?: (values: Record<string, any>) => void): HTMLElement {
    const props ={
        "pluginKey":pluginKey,
        "pluginName":pluginName,
        "pluginValue":pluginValue,
        "onFinish":onFinish
    };


    const container = document.createElement('div');
    container.style.display = 'inline-block'; // 行内块显示
    const root = ReactDOM.createRoot(container);
    root.render(React.createElement(ModalInputValues, props));
    return container;
}


/**
 * 寻找所有匹配项
 * @param context
 * @param targetStr
 * @returns {*[]}
 */
function findAllTargetStrPos(context: string, targetStr: string) {
    const matches = [];
    let startIndex = 0;

    while (true) {
        const index = context.indexOf(targetStr, startIndex);
        if (index === -1) break;

        matches.push({
            start: index,
            end: index + targetStr.length,
            match: targetStr
        });

        startIndex = index + 1; // 继续从下一个位置查找
    }

    return matches;
}


/**
 * 选择值插件
 */
class ModalInputValuesPluginWidget extends WidgetType {
    fullMatch: string;
    pluginKey: string;
    pluginName: string;
    pluginValue: Record<string, any>;
    view: EditorView | null;

    constructor(fullMatch: string, pluginKey: string, pluginName: string, pluginValue: string) {
        super();
        this.fullMatch = fullMatch; // 完整匹配字符串
        this.pluginKey = pluginKey; // 插件键
        this.pluginName = pluginName; // 插件名称
        this.pluginValue = JSON.parse(pluginValue); // 插件值

        console.log('pluginKey', pluginKey);
        console.log('pluginName', pluginName);

        this.view = null; // 当前被点击的DOM元素
    }
    eq(widget: WidgetType): boolean {
        if (!(widget instanceof ModalInputValuesPluginWidget)) return false;
        return this.fullMatch === widget.fullMatch;
    }

    toDOM(view: EditorView): HTMLElement {

        return createPluginComponentView(
            this.pluginKey,
            this.pluginName,
            this.pluginValue,
            (values) => {
                console.log('createPluginComponentView-values', values);

                let currentContextMatches = findAllTargetStrPos(view.state.doc.toString(), "<mi-vals>"+JSON.stringify(this.pluginValue)+"</mi-vals>");

                let contentStart = `$modalInputValues#<mi-tag>`+this.pluginKey+"</mi-tag><mi-name>"+this.pluginName+"</mi-name>";

                currentContextMatches?.forEach((match) => {
                    if(match.end === view.state.selection.main.to || match.start === (view.state.selection.main.from+contentStart.length)){

                        // 更新文档
                        view.dispatch({
                            changes: {
                                from: match.start,
                                to: match.end,
                                insert: "<mi-vals>"+JSON.stringify(values)+"</mi-vals>"
                            }
                        });

                        this.pluginValue = values;
                    }
                })
            }
        );


    }

    updateDOM(dom: HTMLElement, view: EditorView): boolean {
        return true;
    }

    ignoreEvent(event: Event): boolean {
        // return true;
        // 只忽略与下拉框交互相关的事件
        if (event.type === 'click' || event.type === 'mousedown') {
            const target = event.target as HTMLElement;

            if (this.view) {
                this.view.focus();
            }
        }
        if  (event.type === 'keydown') {
            const target = event.target ;
            // console.log('event.key', event.key);
            if (event instanceof KeyboardEvent && target instanceof HTMLElement && target.getAttribute('class') === 'dms-searchInput') {
                if (event.key === 'Backspace' || event.key === 'Delete') {
                    // 阻止默认行为，避免删除装饰器
                    // event.preventDefault();
                    return true;
                }
            }
        }
        return false; // 其他事件传递给编辑器
    }

}


// $modalInputValues#<mi-tag>getUserInfoByWorkNoOrName</mi-tag><mi-name>示例插件</mi-name><mi-vals>{}</mi-vals>
/**
 * 匹配选择值
 */
const modalInputValuesMatcher = new MatchDecorator({
    regexp: /\$modalInputValues#<mi-tag>([\s\S]*?)<\/mi-tag><mi-name>([\s\S]*?)<\/mi-name><mi-vals>([\s\S]*?)<\/mi-vals>/g,
    // regexp:  /\$select#\s*<s-config>([\s\S]*?)<\/s-config>\s*<s-vals>([\s\S]*?)<\/s-vals>/g,
    /**
     * match[0] 包含整个匹配的字符串。
     * match[1] 包含第一个捕获组的内容，即 {} 内的文本，以此类推match[*]。
     * match.index 表示匹配到的子字符串在原字符串中的位置。
     * match.input 表示原始字符串。
     * @param match 正则表达式匹配后的捕获组
     * @returns {Decoration}
     */
    decoration: match => Decoration.replace({
        widget: new ModalInputValuesPluginWidget(match[0], match[1], match[2], match[3]),
    }),
})


/**
 * 插件
 */
export const ModalInputValuesPlugin = ViewPlugin.fromClass( class {
    svMatcher: DecorationSet;
    constructor(view: EditorView) {
        this.svMatcher = modalInputValuesMatcher.createDeco(view);
    };
    update(update: ViewUpdate) {
        // update.view
        this.svMatcher = modalInputValuesMatcher.updateDeco(update, this.svMatcher);
    };

}, {
    decorations: instance => instance.svMatcher,
    provide: plugin => EditorView.atomicRanges.of(view => {
        return view.plugin(plugin)?.svMatcher || Decoration.none
    }),
    eventHandlers: {
        change: (e, view) => {

            return true; // 事件已处理
        },
    }
})
