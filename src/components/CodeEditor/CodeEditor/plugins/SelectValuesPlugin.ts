import {
    Decoration,
    DecorationSet,
    EditorView,
    MatchDecorator,
    ViewPlugin,
    ViewUpdate,
    WidgetType
} from "@codemirror/view";
import {DropdownMultiSelect} from "../widgets/DropdownMultiSelect";


// $select#<s-config>{"selectType":"checkBox","placeholder":"请选择水果","countTip":"selected","width":200,"options":[{"value":"apple","label":"苹果"},{"value":"banana","label":"香蕉"},{"value":"cherry","label":"樱桃"},{"value":"grape","label":"葡萄"}]}</s-config><s-vals>["banana","cherry"]</s-vals>

// $select#<s-config>{"selectType":"radio","placeholder":"请选择水果","countTip":"selected","width":200,"options":[{"value":"apple","label":"苹果"},{"value":"banana","label":"香蕉"},{"value":"cherry","label":"樱桃"},{"value":"grape","label":"葡萄"}]}</s-config><s-vals>["banana","cherry"]</s-vals>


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
class SelectValuesWidget extends WidgetType {
    fullMatch: string;
    selectConfig: any;
    selectValues: any;
    view: EditorView | null;
    currentBeClickDomPos: number | null;

    constructor(fullMatch: string, selectConfig: string, selectValues: string) {
        super();
        this.fullMatch = fullMatch; // 完整匹配字符串
        this.selectConfig = JSON.parse(selectConfig); // 配置对象
        this.selectValues = JSON.parse(selectValues); // 选中值数组

        this.view = null; // 当前被点击的DOM元素
        this.currentBeClickDomPos = null; // 当前被点击的DOM元素的坐标
    }
    eq(widget: WidgetType): boolean {
        if (!(widget instanceof SelectValuesWidget)) return false;
        return this.fullMatch === widget.fullMatch;
    }

    toDOM(view: EditorView): HTMLElement {

        console.log('view', view);
        this.view = view; // 当前被点击的DOM元素

        // 创建实例
        const multiselect = new DropdownMultiSelect({
            options: this.selectConfig?.options,
            placeholder: this.selectConfig?.placeholder,
            width: this.selectConfig?.width,
            countTip: this.selectConfig?.countTip,
            singleSelect: this.selectConfig?.selectType=="checkBox"?false:true,
            onChange: (values) => {

                console.log('选中值已更新:', values);
                // console.log('posA', findAllTargetStrPos(view.state.doc.toString(), this.fullMatch));
                // console.log('posB', findAllTargetStrPos(view.state.doc.toString(), "<s-vals>"+JSON.stringify(this.selectValues)+"</s-vals>"));

                let currentContextMatches = findAllTargetStrPos(view.state.doc.toString(), "<s-vals>"+JSON.stringify(this.selectValues)+"</s-vals>");

                currentContextMatches?.forEach((match) => {
                    if(match.end == this.currentBeClickDomPos){

                        // 更新文档
                        view.dispatch({
                            changes: {
                                from: match.start,
                                to: match.end,
                                insert: "<s-vals>"+JSON.stringify(values)+"</s-vals>"
                            }
                        });
                    }
                })




            }
        });

        multiselect.setSelectedValues(this.selectValues);


        let multiselectDom: HTMLElement | null = multiselect.getElement() ?? document.createElement('div');



        return multiselectDom;


    }

    updateDOM(dom: HTMLElement, view: EditorView): boolean {
        return true;
    }

    ignoreEvent(event: Event): boolean {
        // return true;
        // 只忽略与下拉框交互相关的事件
        if (event.type === 'click' || event.type === 'mousedown') {
            const target = event.target as HTMLElement;
            // console.log('target', target);

            if (this.view) {
                this.currentBeClickDomPos = this.view.posAtDOM(target);
            } else {
                console.warn('EditorView is not available when handling the event.');
            }

            // 下拉框内部的搜素框点击事件由下拉框处理
            if(target.getAttribute('class')=='dms-searchInput'){
                return true;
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


/**
 * 匹配选择值
 */
const selectValuesMatcher = new MatchDecorator({
    regexp: /\$select#<s-config>([\s\S]*?)<\/s-config><s-vals>([\s\S]*?)<\/s-vals>/g,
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
        widget: new SelectValuesWidget(match[0], match[1], match[2]),
    }),
})


/**
 * 插件
 */
export const SelectValuesPlugin = ViewPlugin.fromClass( class {
    svMatcher: DecorationSet;
    constructor(view: EditorView) {
        this.svMatcher = selectValuesMatcher.createDeco(view);
    };
    update(update: ViewUpdate) {
        // update.view
        this.svMatcher = selectValuesMatcher.updateDeco(update, this.svMatcher);
    };

}, {
    decorations: instance => instance.svMatcher,
    provide: plugin => EditorView.atomicRanges.of(view => {
        return view.plugin(plugin)?.svMatcher || Decoration.none
    }),
    eventHandlers: {
        change: (e, view) => {

            // console.log('change', view.plugin(selectValuesPlugin).svMatcher)

            // // 检查事件是否来自下拉选择组件
            // const target = e.target;
            // if (!(target instanceof HTMLInputElement) ||
            //     !['checkbox', 'radio'].includes(target.type)) {
            //     return false;
            // }

           /* // 获取当前点击位置
            const pos = view.posAtDOM(e.target);

            // 查找该位置对应的装饰器范围
            let decorationRange = null;

            view.plugin(selectValuesPlugin).svMatcher.between(0, view.state.doc.length, (from, to, spec) => {
                if (spec.widget instanceof selectValuesWidget && from <= pos && to >= pos) {
                    decorationRange = { from, to, widget: spec.widget };
                    return false; // 停止遍历
                }
                return true;
            });

            // 获取当前下拉选择的所有选中值，e.target.parentElement.parentElement为事件目标所属的下拉选择容器
            const checkboxes =  e.target.parentElement.parentElement.querySelectorAll('input[type="checkbox"], input[type="radio"]');
            const selectedValues = Array.from(checkboxes)
                .filter(checkbox => checkbox.checked)
                .map(checkbox => checkbox.dataset.value);
            console.log('change', checkboxes)

            // 获取匹配的完整文本
            const matchText = view.state.doc.sliceString(decorationRange.from, decorationRange.to);

            // 构建新的<s-vals>内容
            const newValsContent = JSON.stringify(selectedValues);

            // 使用正则替换<s-vals>标签内的内容
            const newMatchText = matchText.replace(
                /<s-vals>([\s\S]*?)<\/s-vals>/,
                `<s-vals>${newValsContent}</s-vals>`
            );

            // 更新文档
            view.dispatch({
                changes: {
                    from: decorationRange.from,
                    to: decorationRange.to,
                    insert: newMatchText
                }
            });*/

            return true; // 事件已处理
        },
    }
})
