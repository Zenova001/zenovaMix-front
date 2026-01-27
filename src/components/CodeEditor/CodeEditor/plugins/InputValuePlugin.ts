// import debounce from 'lodash/debounce';
import * as _ from 'lodash';
import {
    Decoration,
    DecorationSet,
    EditorView,
    MatchDecorator,
    ViewPlugin,
    ViewUpdate,
    WidgetType
} from "@codemirror/view";
import {DropdownInput} from "../widgets/DropdownInput";

// $input#<s-config>{"buttonText":"组织架构人员","customTip":"请输入JSON数组格式文本","inputPlaceholder":"请输入JSON数组格式文本","options":[{"value":"apple","label":"苹果"},{"value":"banana","label":"香蕉"},{"value":"cherry","label":"樱桃"},{"value":"grape","label":"葡萄"}]}</s-config><s-vals>["banana","cherry"]</s-vals>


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


class InputValueWidget extends WidgetType {
    fullMatch: string;
    inputConfig: any;
    inputValue: string;
    view: EditorView | null;
    currentBeClickDomPos: number | null;
    debouncedUpdate: (...args: any[]) => void;

    constructor(
        fullMatch: string,
        inputConfig: string,
        inputValue: string
    ) {
        super();
        this.fullMatch = fullMatch;
        this.inputConfig = JSON.parse(inputConfig);
        this.inputValue = inputValue;

        this.view = null; // 当前被点击的DOM元素
        this.currentBeClickDomPos = null; // 当前被点击的DOM元素的坐标


        // 添加防抖处理（延迟500ms执行更新）
        this.debouncedUpdate = _.debounce(this.handleUpdate.bind(this), 500);
    }
    eq(widget: WidgetType): boolean {
        if (!(widget instanceof InputValueWidget)) return false;
        return this.fullMatch === widget.fullMatch;
    }

    toDOM(view: EditorView): HTMLElement {

        this.view = view; // 当前被点击的DOM元素


        const inputDropdown = new DropdownInput({
            buttonText: this.inputConfig?.buttonText,
            customTip: `<p style="color: #666;">${this.inputConfig?.customTip}</p>`,
            inputPlaceholder: this.inputConfig?.inputPlaceholder,
            onValueChange: (value) => {
                // console.log('当前输入:', value);
                // let currentContextMatches = findAllTargetStrPos(view.state.doc.toString(), "<s-vals>"+this.inputValue+"</s-vals>");
                // currentContextMatches?.forEach((match) => {
                //     if(match.end == this.currentBeClickDomPos){
                //
                //         // 更新文档
                //         view.dispatch({
                //             changes: {
                //                 from: match.start,
                //                 to: match.end,
                //                 insert: "<s-vals>"+value+"</s-vals>"
                //             }
                //         });
                //     }
                // })

                // 使用防抖函数处理更新
                this.debouncedUpdate(value);
            },
        });

        inputDropdown.setValue(this.inputValue);


        const inputDropdownElement = inputDropdown.getElement()?? document.createElement('div');
        return inputDropdownElement;

    }

    updateDOM(dom: HTMLElement, view: EditorView): boolean {
        return true;
    }

    ignoreEvent(event: Event): boolean {
        // return true;
        // 只忽略与下拉框交互相关的事件
        if (event.type === 'click' || event.type === 'mousedown') {
            const target = event.target;
            // console.log('target', target);

            if (target instanceof Node && this.view) {
                this.currentBeClickDomPos = this.view.posAtDOM(target);
            } else {
                this.currentBeClickDomPos = null;
            }


            // 下拉框内部的搜素框点击事件由下拉框处理
            if (
                target instanceof HTMLElement &&
                (target.getAttribute('class') === 'di-input' ||
                    target.getAttribute('class') === 'di-tip')
            ) {
                return true;
            }
        }
        if  (event.type === 'keydown') {
            const target = event.target;
            // 确保 event 是 KeyboardEvent 类型后再访问 key 属性
            if (event instanceof KeyboardEvent && target instanceof HTMLElement && target.getAttribute('class') === 'di-input') {
                if (event.key === 'Backspace' || event.key === 'Delete') {
                    return true;
                }
            }
        }
        return false; // 其他事件传递给编辑器
    }

    handleUpdate(value: string) {
        console.log('防抖后处理输入:', value);
        if (!this.view || !value) return;

        const currentContext = this.view.state.doc.toString();
        const targetStr = `<s-vals>${this.inputValue}</s-vals>`;
        const newTargetStr = `<s-vals>${value}</s-vals>`;

        // 查找所有匹配项（仅更新当前被点击的装饰器位置）
        const matches = findAllTargetStrPos(currentContext, targetStr);
        const targetMatch = matches.find(match => match.end === this.currentBeClickDomPos);

        if (targetMatch) {
            this.view.dispatch({
                changes: {
                    from: targetMatch.start,
                    to: targetMatch.end,
                    insert: newTargetStr
                }
            });
            this.inputValue = value; // 更新内部状态
        }
    }

}


const inputValueMatcher = new MatchDecorator({
    regexp: /\$input#<s-config>([\s\S]*?)<\/s-config><s-vals>([\s\S]*?)<\/s-vals>/g,
    // regexp:  /\$input#\s*<s-config>([\s\S]*?)<\/s-config>\s*<s-vals>([\s\S]*?)<\/s-vals>/g,
    /**
     * match[0] 包含整个匹配的字符串。
     * match[1] 包含第一个捕获组的内容，即 {} 内的文本，以此类推match[*]。
     * match.index 表示匹配到的子字符串在原字符串中的位置。
     * match.input 表示原始字符串。
     * @param match 正则表达式匹配后的捕获组
     * @returns {Decoration}
     */
    decoration: match => Decoration.replace({
        widget: new InputValueWidget(match[0], match[1], match[2]),
    }),
})



export const InputValuePlugin = ViewPlugin.fromClass( class {
    ivMatcher: DecorationSet;
    constructor(view: EditorView) {
        this.ivMatcher = inputValueMatcher.createDeco(view);
    };
    update(update: ViewUpdate) {
        // update.view
        this.ivMatcher = inputValueMatcher.updateDeco(update, this.ivMatcher);
    };

}, {
    decorations: instance => instance.ivMatcher,
    provide: plugin => EditorView.atomicRanges.of(view => {
        return view.plugin(plugin)?.ivMatcher || Decoration.none
    }),
    eventHandlers: {
        change: (e, view) => {

            return true; // 事件已处理
        },
    }
})
