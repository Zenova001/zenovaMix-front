import { autocompletion } from "@codemirror/autocomplete";
import { indentWithTab } from "@codemirror/commands";
import { codeFolding, foldGutter } from "@codemirror/language";
import { Compartment, EditorState, Extension, Text } from "@codemirror/state";
import { EditorView, keymap, showPanel, ViewUpdate } from "@codemirror/view";
import { basicSetup } from "codemirror";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { BaseEditorProps } from "../scripts/common/base";
import javaCompletions from "../scripts/completions/java_completions";
import {
  getAutoCompleteConfig,
  getCodeEditorLanguageConfig,
  getLanguageSupportConfig,
  getLinterConfig,
} from "../scripts/language/editor_language_config";

import { InputValuePlugin } from "../plugins/InputValuePlugin";
// import {SelectValuesPlugin} from "./scripts/plugins/SelectValuesPlugin";
import { CmFoldCodePlugin } from "../plugins/CmFoldCodePlugin";
import { CmMarkdownCodePlugin } from "../plugins/CmMarkdownCodePlugin";
import { CmReadOnlyCodePlugin } from "../plugins/CmReadOnlyCodePlugin";
import { LockAfterStringPlugin } from "../plugins/LockAfterStringPlugin";
import { LockBeforeStringPlugin } from "../plugins/LockBeforeStringPlugin";
import { MinimapPreviewPlugin } from "../plugins/MinimapPreviewPlugin";
import { ModalInputValuesPlugin } from "../plugins/ModalInputValuesPlugin";
import { VarViewPlugin } from "../plugins/VarViewPlugin";

// function createEditor(beProps: BaseEditorProps) {
//   const language = new Compartment(); // 语言设置
//   const tabSize = new Compartment(); // 缩进设置
//   const readOnly = new Compartment(); // 缩进设置
//
//   // 创建 CodeMirror 编辑器状态
//   const state = EditorState.create({
//     doc: beProps.value, // 设置文档内容
//     // style: { height: "600px", textAlign: "left" },
//     extensions: [
//       // oneDark,
//
//       /**
//        * 使用 CodeMirror 的基础设置
//        */
//       basicSetup,
//
//       /**
//        * 是否只读
//        */
//       // readOnly.of(EditorState.readOnly.of(beProps.readOnly)),
//       EditorState.readOnly.of(beProps.readOnly),
//
//
//       /**
//        * 自定义样式/插件/视图
//        */
//       // underlineTheme,
//       // vfUnderlineField,
//       // vfHover,
//       // new VFPlugin(this.funArray, this.varArray).getPlugin(),
//       // CollapseTextPlugin,
//       // InputValuePlugin,
//       // SelectValuesPlugin,
//
//       // /**
//       //  * 增加计算字数的面板
//       //  */
//       // showPanel.of(wordCountPanel),
//
//       /**
//        * 代码折叠
//        */
//       foldGutter({
//         markerDOM: (open) => {
//           let icon = document.createElement('span');
//           icon.innerText = open ? '⊟' : '⊞';
//           return icon;
//         },
//       }),
//
//       /**
//        * Tab 键处理
//        */
//       keymap.of([indentWithTab]),
//
//       /**
//        * 设置 tab 缩进大小
//        */
//       tabSize.of(EditorState.tabSize.of(8)),
//
//       /**
//        * 语言配置
//        */
//       getLanguageConfig(this.language),
//       // language.of(vue()),  // 设置语言为 vue
//       /**
//        * 注册一个更新监听器，捕捉编辑器内容变化
//        */
//       EditorView.updateListener.of((v) => {
//         if (v.docChanged) {
//           // // 获取当前光标位置
//           // const cursor = v.state.selection.main.head;
//           // // 获取当前光标所在行
//           // const line = v.state.doc.lineAt(cursor);
//           // // 获取当前行内容
//           // const lineText = line.text;
//           // // 获取当前行开头的缩进字符数
//           // const indent = lineText.match(/^\s*/)[0].length;
//           // // 获取当前行开头的缩进字符数
//           // const indentString = ' '.repeat(indent);
//           // v.view.dispatch({
//           //   changes: {
//           //     from: line.from,
//           //     to: line.to,
//           //     insert: indentString,
//           //   },
//           // });
//           beProps.onChange( v.state.doc.toString()); // 更新内容，传值给父组件
//         }
//       }),
//
//       /**
//        * 额外自定义的扩展配置
//        */
//       ...(beProps.customExtensions ?? []),
//
//       // /**
//       //  * 扩展自定义主题
//       //  */
//       // EditorView.theme(beProps.customTheme, { dark: false }),
//     ],
//   });
//
//   // 创建并渲染编辑器视图
//   return new EditorView({
//     state,
//     parent: document.querySelector('#' + beProps.codeMirrorId),
//   });
// }

export function customFold(): Extension {
  function customCodeFolding(): Extension {
    return codeFolding({
      placeholderDOM: (view, onclick) => {
        let element = document.createElement("span");
        element.textContent = "????";
        element.setAttribute("aria-label", "folded code");
        element.title = "unfold";
        element.className = "cm-foldPlaceholder";
        element.onclick = onclick;
        return element;
      },
    });
  }

  const foldGutterExtension = foldGutter() as Extension[];
  foldGutterExtension.pop();
  foldGutterExtension.push(customCodeFolding());
  return foldGutterExtension;
}

/*字数动态计算看板-START********************************************************************************/

function countWords(doc: Text) {
  // let count = 0, iter = doc.iter()
  // while (!iter.next().done) {
  //   let inWord = false
  //   for (let i = 0; i < iter.value?.length; i++) {
  //     let word = /\w/.test(iter.value[i])
  //     if (word && !inWord) count++
  //     inWord = word
  //   }
  // }
  return `字数: ${doc.toString()?.length}`;
}

function wordCountPanel(view: EditorView) {
  let dom = document.createElement("div");
  dom.textContent = countWords(view.state.doc);
  dom.style.cssText = `
            font-size: 15px;
            background-color: rgb(224.6, 242.8, 215.6); /* 自定义背景色 */
            color: rgb(115.2, 117.6, 122.4); /* 自定义文字颜色 */
          `;
  return {
    dom,
    update(update: ViewUpdate) {
      if (update.docChanged) dom.textContent = countWords(update.state.doc);
    },
  };
}

/*字数动态计算看板-END********************************************************************************/

// 配置常量（根据实际样式调整）
const LINE_HEIGHT = 21; // 单行高度（px，匹配 .cm-line 实际行高）
const PADDING_VERTICAL = 8; // 编辑器上下内边距（px）
// 替换原来错误的 EditorView.style 部分为以下内容：
const themeExtension = EditorView.theme({
  "&": {
    height: `100%`,
  },
});

// 定义暴露给父组件的方法接口
export interface BaseEditorRef {
  insertContentOnEditorCursor: (content: string) => void;
  getContent: () => string;
}
// 修改组件定义，使用 forwardRef
const BaseEditor = forwardRef<BaseEditorRef, BaseEditorProps>(
  (beProps, ref) => {
    // function BaseEditor(beProps: BaseEditorProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const editorRef = useRef<EditorView | null>(null);

    const insertContentOnEditorCursor = (content: string) => {
      if (editorRef.current) {
        // 先让编辑器获得焦点
        editorRef.current.focus();

        editorRef.current.dispatch(
          editorRef.current.state.replaceSelection(content)
        );

        editorRef.current.focus();
      }
    };
    const getContent = () => {
      return editorRef.current?.state.doc.toString() || "";
    };
    // 暴露方法给父组件
    useImperativeHandle(ref, () => ({
      insertContentOnEditorCursor,
      getContent,
    }));

    useEffect(() => {
      if (!containerRef.current) return;

      // 关键：给编辑器容器加100%高度样式
      containerRef.current.style.height = "100%";
      containerRef.current.style.overflow = "hidden"; // 避免容器自身滚动

      const language = new Compartment();
      const tabSize = new Compartment();
      const readOnly = new Compartment();

      const linterConfig = getLinterConfig(beProps.language);
      const languageSupport = getLanguageSupportConfig(beProps.language);
      const codeEditorLanguageConfig = getCodeEditorLanguageConfig(
        beProps.language
      );
      const extensions: Extension[] = [
        // oneDark,

        /**
         * 使用 CodeMirror 的基础设置
         */
        basicSetup,

        themeExtension,

        // showMinimap.compute(['doc'], (state) => {
        //     return {
        //         create: (view) => {
        //             const dom = document.createElement('div');
        //             return { dom };
        //         },
        //         /* 可选配置 */
        //         displayText: 'blocks',
        //         showOverlay: 'always',
        //         // gutters: [ { 1: '#00FF00', 2: '#00FF00' } ], // 如果需要可启用
        //     };
        // }),

        // showMinimap.compute(['doc', 'selection'], (state) => {
        //     return {
        //         enabled: true,
        //         create: (view) => {
        //             const dom = document.createElement('div');
        //
        //                     dom.addEventListener('mousemove', (e) => {
        //                         // console.log('小地图 hover 生效');
        //                         // handleMouseMove(e);
        //                     });
        //
        //                     // 创建预览窗容器
        //                     const previewDom = document.createElement('div');
        //             // previewDom.style.zIndex = '9999';
        //             // previewDom.style.position = 'absolute';
        //             // previewDom.style.display = 'block';
        //             previewDom.textContent = '预览';
        //             // previewDom.style.background = '#282c34';
        //             // previewDom.style.color = '#abb2bf';
        //             // previewDom.style.left = '-200px';
        //                             previewDom.style.cssText = `
        //               position: relative;
        //               left: -200px;
        //               top: 20%;
        //               width: 500px;
        //               background: '#282c34';
        //               border: 1px solid '#ddd';
        //               border-radius: 4px;
        //               box-shadow: '0 2px 8px rgba(0,0,0,0.3)';
        //               padding: 8px;
        //               font-size: '14px';
        //               line-height: 1.4;
        //               font-family: monospace;
        //               white-space: pre;
        //               overflow: hidden;
        //               z-index: 9999;
        //               display: block;
        //               pointer-events: none;
        //               color: #abb2bf;
        //             `;
        //
        //
        //                     // 添加到小地图容器
        //                     dom.appendChild(previewDom);
        //
        //
        //
        //                     const totalLines = state.doc.lines;
        //                     // 防抖计时器
        //                     let debounceTimer: NodeJS.Timeout | null = null;
        //                     let previewLines = 5;
        //                     let debounce = 50 ;
        //                     // 鼠标移动 - 实时更新预览内容
        //                     const handleMouseMove = (e: DOMEventMap['mousemove']) => {
        //                         clearTimeout(debounceTimer!);
        //                         debounceTimer = setTimeout(() => {
        //                             const minimapRect = dom.getBoundingClientRect();
        //                             const mouseY = e.clientY - minimapRect.top;
        //
        //                             // 计算对应主编辑器行号
        //                             const lineRatio = mouseY / minimapRect.height;
        //                             const targetLine = Math.floor(lineRatio * totalLines) + 1;
        //
        //                             // 提取上下文代码
        //                             const startLine = Math.max(1, targetLine - Math.floor(previewLines / 2));
        //                             const endLine = Math.min(totalLines, startLine + previewLines - 1);
        //
        //                             // 生成预览内容
        //                             let previewText = '';
        //                             for (let line = startLine; line <= endLine; line++) {
        //                                 const lineObj = state.doc.line(line);
        //                                 previewText += lineObj.text + '\n';
        //                             }
        //
        //                             console.log('当前行号:', targetLine);
        //                             console.log('预览内容:', previewText);
        //
        //                             // 更新预览内容
        //                             previewDom.textContent = previewText.trim();
        //                             // // 调整位置避免超出视口
        //                             // const previewRect = previewDom.getBoundingClientRect();
        //                             // if (previewRect.bottom > window.innerHeight) {
        //                             //     previewDom.style.top = `${window.innerHeight - previewRect.height - 20}px`;
        //                             // } else {
        //                             //     previewDom.style.top = `${-50}%`;
        //                             // }
        //
        //                         }, debounce);
        //                     };
        //
        //             return { dom };
        //         },
        //         eventHandlers: {
        //             mousemove: (mouseEvent, editorView) => {
        //                 console.log('鼠标移动事件生效');
        //                 console.log('当前鼠标位置:', editorView.state.doc);
        //
        //                 const totalLines =  editorView.state.doc.lines;
        //                 // 防抖计时器
        //                 let debounceTimer: NodeJS.Timeout | null = null;
        //                 let previewLines = 5;
        //                 let debounce = 50 ;
        //
        //
        //
        //                 // 鼠标移动 - 实时更新预览内容
        //                 const handleMouseMove = (e: DOMEventMap['mousemove']) => {
        //                     clearTimeout(debounceTimer!);
        //                     debounceTimer = setTimeout(() => {
        //                         const minimapRect = editorView.dom.getBoundingClientRect();
        //                         const mouseY = e.clientY - minimapRect.top;
        //
        //                         // 计算对应主编辑器行号
        //                         const lineRatio = mouseY / minimapRect.height;
        //                         const targetLine = Math.floor(lineRatio * totalLines) + 1;
        //
        //                         // 提取上下文代码
        //                         const startLine = Math.max(1, targetLine - Math.floor(previewLines / 2));
        //                         const endLine = Math.min(totalLines, startLine + previewLines - 1);
        //
        //                         // 生成预览内容
        //                         let previewText = '';
        //                         for (let line = startLine; line <= endLine; line++) {
        //                             const lineObj = editorView.state.doc.line(line);
        //                             previewText += lineObj.text + '\n';
        //                         }
        //
        //                         console.log('当前行号:', targetLine);
        //                         console.log('预览内容:', previewText);
        //
        //                         // 更新预览内容
        //                         // previewDom.textContent = previewText.trim();
        //                         // // 调整位置避免超出视口
        //                         // const previewRect = previewDom.getBoundingClientRect();
        //                         // if (previewRect.bottom > window.innerHeight) {
        //                         //     previewDom.style.top = `${window.innerHeight - previewRect.height - 20}px`;
        //                         // } else {
        //                         //     previewDom.style.top = `${-50}%`;
        //                         // }
        //
        //                     }, debounce);
        //                 };
        //
        //
        //                 handleMouseMove(mouseEvent);
        //
        //             },
        //         },
        //         /* 可选配置 */
        //         displayText: 'blocks',
        //         showOverlay: 'always',
        //         // gutters: [ { 1: '#00FF00', 2: '#00FF00' } ], // 如果需要可启用
        //     };
        // }),

        // showMinimap.compute(['doc'], (state) => ({
        //     create: (view) => {
        //         const dom = document.createElement('div');
        //         dom.style.width = '120px';
        //         dom.style.height = '100%';
        //         dom.style.position = 'relative';
        //         // dom.style.background = 'rgba(255, 0, 0, 0.2)';
        //         dom.addEventListener('mousemove', (e) => {
        //             console.log('小地图 hover 生效');
        //             handleMouseMove(e);
        //             // // 获取当前光标位置
        //             // const cursor = state.selection.main.head;
        //             // // 获取当前光标所在行
        //             // const line = state.doc.lineAt(cursor);
        //             // // 获取当前行内容
        //             // const lineText = line.text;
        //             //
        //             // console.log('当前行:', line);
        //             // console.log('当前行内容:', state.doc);
        //
        //         });
        //
        //         // 创建预览窗容器
        //         const previewDom = document.createElement('div');
        //         // previewDom.className = 'cm-minimap-preview';
        //         previewDom.style.cssText = `
        //   position: relative;
        //   left: 200px;
        //   top: 20%;
        //   width: 500px;
        //   background: '#282c34';
        //   border: 1px solid '#ddd';
        //   border-radius: 4px;
        //   box-shadow: '0 2px 8px rgba(0,0,0,0.3)';
        //   padding: 8px;
        //   font-size: '14px';
        //   line-height: 1.4;
        //   font-family: monospace;
        //   white-space: pre;
        //   overflow: hidden;
        //   z-index: 9999;
        //   display: block;
        //   pointer-events: none;
        //   color: #abb2bf;
        // `;
        //
        //
        //         // 添加到小地图容器
        //         // dom.appendChild(previewDom);
        //
        //
        //
        //         const totalLines = state.doc.lines;
        //         // 防抖计时器
        //         let debounceTimer: NodeJS.Timeout | null = null;
        //         let previewLines = 5;
        //         let debounce = 50 ;
        //         // 鼠标移动 - 实时更新预览内容
        //         const handleMouseMove = (e: DOMEventMap['mousemove']) => {
        //             clearTimeout(debounceTimer!);
        //             debounceTimer = setTimeout(() => {
        //                 const minimapRect = dom.getBoundingClientRect();
        //                 const mouseY = e.clientY - minimapRect.top;
        //
        //                 // 计算对应主编辑器行号
        //                 const lineRatio = mouseY / minimapRect.height;
        //                 const targetLine = Math.floor(lineRatio * totalLines) + 1;
        //
        //                 // 提取上下文代码
        //                 const startLine = Math.max(1, targetLine - Math.floor(previewLines / 2));
        //                 const endLine = Math.min(totalLines, startLine + previewLines - 1);
        //
        //                 // 生成预览内容
        //                 let previewText = '';
        //                 for (let line = startLine; line <= endLine; line++) {
        //                     const lineObj = state.doc.line(line);
        //                     previewText += lineObj.text + '\n';
        //                 }
        //
        //                 console.log('当前行号:', targetLine);
        //                 console.log('预览内容:', previewText);
        //
        //             }, debounce);
        //         };
        //
        //
        //
        //         return { dom, displayText: 'blocks' };
        //     },
        //     displayText: 'blocks',
        //     showOverlay: 'always',
        // })),

        /**
         * 是否只读
         */
        readOnly.of(EditorState.readOnly.of(beProps.readOnly)),

        //       /**
        //        * 自定义样式/插件/视图
        //        */
        //       // underlineTheme,
        //       // vfUnderlineField,
        //       // vfHover,
        //       // new VFPlugin(this.funArray, this.varArray).getPlugin(),
        //       // CollapseTextPlugin,
        InputValuePlugin,
        VarViewPlugin(beProps.varArray ?? []),
        ModalInputValuesPlugin,

        /**
         * 增加计算字数的面板
         */
        showPanel.of(wordCountPanel),

        /**
         * 代码折叠
         */
        foldGutter({
          // markerDOM: (open) => {
          //     let icon = document.createElement('span');
          //     // icon.innerText = open ? '⊟' : '⊞';
          //     // icon.innerText = open ? '▼' : '▶';
          //     icon.innerText = open ? '▽' : '▷';
          //     return icon;
          // },
          openText: "▽",
          closedText: "▷",
        }),

        // customFold(),

        CmFoldCodePlugin({
          // allowNesting: true,
          // gutterMarker: (open) => {
          //     const icon = document.createElement('span');
          //     icon.innerText = open ? '−' : '+';
          //     return icon;
          // }
        }),

        CmReadOnlyCodePlugin({
          showLockIcon: true,
          // defaultCollapsed: true,
        }),

        CmMarkdownCodePlugin({
          showLockIcon: true,
          // defaultCollapsed: true,
        }),

        LockAfterStringPlugin({
          lockString: beProps?.scriptSuffixStr ?? "// LockAfterString",
        }),

        LockBeforeStringPlugin({
          lockString: beProps?.scriptPrefixStr ?? "// LockBeforeString",
        }),

        // 集成鸟瞰图小地图插件（可自定义配置）
        MinimapPreviewPlugin({
          previewLines: 7,
          previewWidth: 350,
          fontSize: "14px",
          bgColor: "#282c34",
          borderColor: "#4b5258",
        }),

        // autocompletion( {override: [javaCompletions]}),
        autocompletion({
          override: [
            (context) =>
              getAutoCompleteConfig(context, [
                ...javaCompletions,
                ...(beProps.varArray ?? []),
                ...(beProps.funArray ?? []),
                ...(beProps.extendCustomCompletions ?? []),
              ]),
          ],
        }),
        // javaLanguage.data.of({ autocomplete: javaCompletions }),

        /**
         * Tab 键处理
         */
        keymap.of([indentWithTab]),

        /**
         * 设置 tab 缩进大小
         */
        tabSize.of(EditorState.tabSize.of(8)),

        /**
         * 监听文档变化
         */
        EditorView.updateListener.of((v) => {
          if (v.docChanged) {
            beProps.onChange(v.state.doc.toString());
          }
        }),

        /**
         * 自定义扩展
         */
        ...(beProps.customExtensions ?? []),
      ];

      if (linterConfig) {
        extensions.push(linterConfig);
      }
      if (languageSupport) {
        extensions.push(languageSupport);
      }
      if (codeEditorLanguageConfig) {
        extensions.push(codeEditorLanguageConfig);
      }

      if (beProps.customTheme) {
        extensions.push(EditorView.theme(beProps.customTheme, { dark: false }));
      }

      const state = EditorState.create({
        doc: beProps.value,
        extensions,
      });

      editorRef.current = new EditorView({
        state,
        parent: containerRef.current, // 确保不会为 null
      });

      return () => {
        if (editorRef.current) {
          editorRef.current.destroy();
          editorRef.current = null;
        }
      };
    }, [
      beProps.doResize,
      beProps.customExtensions,
      beProps.customTheme,
      beProps.readOnly,
      beProps.language,
      beProps.extendLanguageConfig,
      beProps.containerId,
      beProps.extendCustomCompletions,
      beProps.varArray,
      beProps.funArray,
      beProps.scriptPrefixStr,
      beProps.scriptSuffixStr,
    ]); // 仅依赖关键属性变化

    // 【关键】文档内容变化时，通过 dispatch 更新，不重建编辑器
    useEffect(() => {
      if (editorRef.current) {
        const currentDoc = editorRef.current.state.doc.toString();

        // 添加更严格的比较
        const areDifferent = beProps.value !== currentDoc;
        if (areDifferent) {
          // console.log('Updating document...');
          editorRef.current.dispatch({
            changes: {
              from: 0,
              to: editorRef.current.state.doc.length,
              insert: beProps.value,
            },
          });
        } else {
        }
      }
    }, [beProps.value]); // 仅监听值变化，通过 dispatch 高效更新

    return <div ref={containerRef} id={beProps.containerId}></div>;
  }
);

export default BaseEditor;
