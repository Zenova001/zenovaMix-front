/**
 * @description render elem
 * @author wangfupeng
 */

import { DomEditor, IDomEditor, SlateElement } from "@wangeditor/editor";
import { h, VNode } from "snabbdom";
import { MentionElement } from "./custom-types";

function renderMention(
  elem: SlateElement,
  children: VNode[] | null,
  editor: IDomEditor
): VNode {
  // 当前节点是否选中
  const selected = DomEditor.isNodeSelected(editor, elem);
  const { value, varId, varName, isNotNull } = elem as MentionElement;

  // 构建 vnode
  const vnode = h(
    "span",
    {
      props: {
        contentEditable: false, // 不可编辑
      },
      attrs: {
        "data-w-e-type": "mention",
        "data-is-not-null": isNotNull,
        "data-var-name": varName,
        "data-var-id": varId,
        "data-value": value,
      },
      style: {
        marginLeft: "3px",
        marginRight: "3px",
        color: "rgb(56,92,223)",
        background: selected // 选中/不选中，样式不一样
          ? "#eee" // wangEditor 提供了 css var https://www.wangeditor.com/v5/theme.html
          : "",
        borderBottom: "1px solid rgb(56,92,223)",
        borderRadius: "3px",
        padding: "0 3px",
      },
    },
    `${value}` // 如 `@张三`
  );

  return vnode;
}

const conf = {
  type: "mention", // 节点 type ，重要！！！
  renderElem: renderMention,
};

export default conf;
