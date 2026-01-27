import MyIcon from "@/components/MyIcon";
import {
  Decoration,
  DecorationSet,
  EditorView,
  MatchDecorator,
  ViewPlugin,
  ViewUpdate,
  WidgetType,
} from "@codemirror/view";
import { Popover, Tag } from "antd";
import React from "react";
import ReactDOM from "react-dom/client";
import { CustomCompletions } from "../scripts/common/base";

function createPluginComponentView(
  pluginKey: string = "变量" + new Date().getTime(),
  varArray: CustomCompletions[] = []
): HTMLElement {
  console.log("createPluginComponentView", varArray);
  const container = document.createElement("div");
  container.style.display = "inline-block"; // 行内块显示
  const root = ReactDOM.createRoot(container);

  // 根据pluginKey匹配对应的CustomCompletions对象
  const matchedItem = varArray.find((item) => {
    // console.log('item.key', item.key.trim(), pluginKey.trim(), item.key.trim()===pluginKey.trim());
    return pluginKey.trim() === item.key.trim();
  });
  // 如果匹配到，则显示label内容，否则显示pluginKey
  const displayName = matchedItem ? matchedItem?.displayLabel : pluginKey;

  // 创建一个包含按钮和模态框的React组件
  const PluginComponent = () => {
    const [pluginName, setPluginName] = React.useState(displayName);

    return React.createElement(
      Popover,
      {
        title: pluginName,
        trigger: "click",
        placement: "top",
        content: React.createElement(
          "pre",
          {
            style: {
              padding: "10px",
              backgroundColor: "#f5f5f5",
              borderRadius: "4px",
              fontSize: "12px",
              lineHeight: "1.4",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            },
          },
          JSON.stringify(
            {
              key: matchedItem?.key,
              apply: matchedItem?.apply,
              info: matchedItem?.info,
              detail: matchedItem?.detail,
            },
            null,
            2
          )
        ),
      },

      React.createElement(
        Tag,
        {
          color: "processing",
          icon: React.createElement(
            MyIcon,
            {
              iconName: "nova-variable",
            },
            null
          ),
          style: {
            height: "20px",
            fontSize: "12px",
            padding: "0 7px",
          },
        },
        pluginName
      ),
      null
    );
  };

  root.render(React.createElement(PluginComponent));
  return container;
}

class VarViewPluginWidget extends WidgetType {
  fullMatch: string;
  pluginKey: string;
  varArray: CustomCompletions[];
  view: EditorView | null;

  constructor(
    fullMatch: string,
    pluginKey: string,
    varArray: CustomCompletions[]
  ) {
    super();
    this.fullMatch = fullMatch; // 完整匹配字符串
    this.pluginKey = pluginKey; // 插件键
    this.varArray = varArray; // 自定义补全数组

    this.view = null; // 当前被点击的DOM元素
  }
  eq(widget: WidgetType): boolean {
    if (!(widget instanceof VarViewPluginWidget)) return false;
    return this.fullMatch === widget.fullMatch;
  }

  toDOM(view: EditorView): HTMLElement {
    return createPluginComponentView(this.pluginKey, this.varArray);
  }

  updateDOM(dom: HTMLElement, view: EditorView): boolean {
    return true;
  }

  ignoreEvent(event: Event): boolean {
    // return true;
    // 只忽略与下拉框交互相关的事件
    if (event.type === "click" || event.type === "mousedown") {
      const target = event.target as HTMLElement;

      if (this.view) {
        this.view.focus();
      }
    }
    if (event.type === "keydown") {
      const target = event.target;
      // console.log('event.key', event.key);
      if (
        event instanceof KeyboardEvent &&
        target instanceof HTMLElement &&
        target.getAttribute("class") === "dms-searchInput"
      ) {
        if (event.key === "Backspace" || event.key === "Delete") {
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
 * 插件
 */
export const VarViewPlugin = (varArray: CustomCompletions[]) => {
  // 创建匹配器
  const varViewMatcher = new MatchDecorator({
    regexp: /\$var#\{([\s\S]*?)\}/g,
    /**
     * match[0] 包含整个匹配的字符串。
     * match[1] 包含第一个捕获组的内容，即 {} 内的文本，以此类推match[*]。
     * match.index 表示匹配到的子字符串在原字符串中的位置。
     * match.input 表示原始字符串。
     * @param match 正则表达式匹配后的捕获组
     * @returns {Decoration}
     */
    decoration: (match) =>
      Decoration.replace({
        widget: new VarViewPluginWidget(match[0], match[1], varArray),
      }),
  });

  return ViewPlugin.fromClass(
    class {
      pluginMatcher: DecorationSet;
      varArray: CustomCompletions[];

      constructor(view: EditorView) {
        this.pluginMatcher = varViewMatcher.createDeco(view);
        this.varArray = varArray;
      }

      update(update: ViewUpdate) {
        // update.view
        this.pluginMatcher = varViewMatcher.updateDeco(
          update,
          this.pluginMatcher
        );
      }
    },
    {
      decorations: (instance) => instance.pluginMatcher,
      provide: (plugin) =>
        EditorView.atomicRanges.of((view) => {
          return view.plugin(plugin)?.pluginMatcher || Decoration.none;
        }),
      eventHandlers: {
        change: (e, view) => {
          return true; // 事件已处理
        },
      },
    }
  );
};
