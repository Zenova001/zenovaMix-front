import { Facet } from '@codemirror/state';
import { DOMEventMap, EditorView, ViewUpdate } from '@codemirror/view';
import { MinimapConfig, showMinimap } from '@replit/codemirror-minimap';
import type { Extension } from '@codemirror/state';

// 插件配置选项
export interface MinimapPreviewOptions {
    previewLines?: number;      // 预览行数（默认 5 行）
    previewWidth?: number;      // 预览宽度（默认 300px）
    fontSize?: string;          // 预览字体大小（默认 14px）
    borderColor?: string;       // 预览边框颜色（默认 #ddd）
    bgColor?: string;           // 预览背景色（默认 #282c34）
    shadow?: string;            // 预览阴影（默认增强可读性）
    offsetX?: number;           // X 偏移（默认 10px）
    offsetY?: number;           // Y 偏移（默认 -50%）
    debounce?: number;          // 防抖延迟（默认 50ms）
}

// 创建小地图容器
const minimapDom = document.createElement('div');
// minimapDom.style.position = 'relative';



export function MinimapPreviewPlugin(options: MinimapPreviewOptions = {}): Extension {
    // 创建预览窗容器
    const previewDom = document.createElement('div');

    // 合并默认配置
    const {
        previewLines = 8,
        previewWidth = 300,
        fontSize = '14px',
        borderColor = '#ddd',
        bgColor = '#282c34',
        shadow = '0 2px 8px rgba(0,0,0,0.3)',
        offsetX = 10,
        offsetY = -50,
        debounce = 50,
    } = options;

    // 防抖计时器
    let debounceTimer: NodeJS.Timeout | null = null;

    return [
        // 小地图核心配置

        showMinimap.compute(['doc', 'selection'], (state) => {
            return {
                enabled: true,
                create: (view) => {
                    const dom = document.createElement('div');

                            dom.addEventListener('mousemove', (e) => {
                                // console.log('小地图 hover 生效');
                                // handleMouseMove(e);
                            });


                            previewDom.style.cssText = `
                              position: absolute;
                              left: -500px;
                              top: 20%;
                              width: 500px;
                              // background: '#666666';
                              background-color: rgba(0,0,0,0.5);
                              border: 1px solid '#ddd';
                              border-radius: 4px;
                              box-shadow: '0 2px 8px rgba(0,0,0,0.3)';
                              padding: 8px;
                              font-size: '14px';
                              line-height: 1.4;
                              font-family: monospace;
                              white-space: pre;
                              overflow: hidden;
                              z-index: 9999;
                              display: none;
                              pointer-events: none;
                              color: #abb2bf;
                            `;
                            // previewDom.style.backgroundColor = 'rgba(0,0,0,0.5)';
                            previewDom.style.height = `${previewLines * 20}px`;
                            // previewDom.style.width = `300px`;
                            const viewWidth =view.dom.clientWidth;
                            if(viewWidth!=null && viewWidth>0){
                                previewDom.style.width = `${viewWidth*0.6}px`;
                                previewDom.style.left = `-${viewWidth*0.6}px`;
                            }
                            previewDom.style.color = '#fff';
                            // previewDom.className = 'overflow-auto';




                            // 添加到小地图容器
                            dom.appendChild(previewDom);



                            // const totalLines = state.doc.lines;
                            // // 防抖计时器
                            // let debounceTimer: NodeJS.Timeout | null = null;
                            // let previewLines = 5;
                            // let debounce = 50 ;
                            // // 鼠标移动 - 实时更新预览内容
                            // const handleMouseMove = (e: DOMEventMap['mousemove']) => {
                            //     clearTimeout(debounceTimer!);
                            //     debounceTimer = setTimeout(() => {
                            //         const minimapRect = dom.getBoundingClientRect();
                            //         const mouseY = e.clientY - minimapRect.top;
                            //
                            //         // 计算对应主编辑器行号
                            //         const lineRatio = mouseY / minimapRect.height;
                            //         const targetLine = Math.floor(lineRatio * totalLines) + 1;
                            //
                            //         // 提取上下文代码
                            //         const startLine = Math.max(1, targetLine - Math.floor(previewLines / 2));
                            //         const endLine = Math.min(totalLines, startLine + previewLines - 1);
                            //
                            //         // 生成预览内容
                            //         let previewText = '';
                            //         for (let line = startLine; line <= endLine; line++) {
                            //             const lineObj = state.doc.line(line);
                            //             previewText += lineObj.text + '\n';
                            //         }
                            //
                            //         console.log('当前行号:', targetLine);
                            //         console.log('预览内容:', previewText);
                            //
                            //         // 更新预览内容
                            //         previewDom.textContent = previewText.trim();
                            //         // // 调整位置避免超出视口
                            //         // const previewRect = previewDom.getBoundingClientRect();
                            //         // if (previewRect.bottom > window.innerHeight) {
                            //         //     previewDom.style.top = `${window.innerHeight - previewRect.height - 20}px`;
                            //         // } else {
                            //         //     previewDom.style.top = `${-50}%`;
                            //         // }
                            //
                            //     }, debounce);
                            // };

                    return { dom };
                },
                eventHandlers: {
                    mousemove: (mouseEvent, editorView) => {
                        // console.log('鼠标移动事件生效');
                        // console.log('当前鼠标位置:', editorView.state.doc);

                        const totalLines =  editorView.state.doc.lines;
                        // 防抖计时器
                        let debounceTimer: NodeJS.Timeout | null = null;
                        // let previewLines = 8;
                        let debounce = 50 ;


                        // previewDom.style.cssText = `
                        //             position: absolute;
                        //             left: ${previewWidth + offsetX}px;
                        //             top: ${offsetY}%;
                        //             width: ${previewWidth}px;
                        //             background: ${bgColor};
                        //             border: 1px solid ${borderColor};
                        //             border-radius: 4px;
                        //             box-shadow: ${shadow};
                        //             padding: 8px;
                        //             font-size: ${fontSize};
                        //             line-height: 1.4;
                        //             font-family: monospace;
                        //             white-space: pre;
                        //             overflow: hidden;
                        //             z-index: 10000;
                        //             display: none;
                        //             pointer-events: none;
                        //             color: #abb2bf;
                        //           `;


                        // 鼠标移动 - 实时更新预览内容
                        const handleMouseMove = (e: DOMEventMap['mousemove']) => {
                            clearTimeout(debounceTimer!);
                            debounceTimer = setTimeout(() => {
                                const minimapRect = editorView.dom.getBoundingClientRect();
                                const mouseY = e.clientY - minimapRect.top;

                                // 计算对应主编辑器行号
                                const lineRatio = mouseY / minimapRect.height;
                                const targetLine = Math.floor(lineRatio * totalLines) + 1;

                                // 提取上下文代码
                                const startLine = Math.max(1, targetLine - Math.floor(previewLines / 2));
                                const endLine = Math.min(totalLines, startLine + previewLines - 1);

                                // 生成预览内容
                                let previewText = '';
                                for (let line = startLine; line <= endLine; line++) {
                                    const lineObj = editorView.state.doc.line(line);
                                    previewText += lineObj.text + '\n';
                                }

                                // console.log('当前行号:', targetLine);
                                // console.log('预览内容:', previewText);

                                // 更新预览内容
                                previewDom.textContent = previewText.trim();
                                // // 调整位置避免超出视口
                                // const previewRect = previewDom.getBoundingClientRect();
                                // if (previewRect.bottom > window.innerHeight) {
                                //     previewDom.style.top = `${window.innerHeight - previewRect.height - 20}px`;
                                // } else {
                                //     previewDom.style.top = `${offsetY}%`;
                                // }

                                previewDom.style.top = `${mouseY-50}px`;


                            }, debounce);
                        };


                        handleMouseMove(mouseEvent);

                    },
                    mouseleave: (mouseEvent, editorView) => {
                        // console.log('鼠标离开事件生效');
                        // console.log('当前鼠标位置:', editorView.state.doc);

                        // 鼠标离开 - 隐藏预览
                        previewDom.style.display = 'none';
                    },
                    mouseenter: (mouseEvent, editorView) => {
                        // console.log('鼠标进入事件生效');
                        // console.log('当前鼠标位置:', editorView.state.doc);
                        previewDom.style.display = 'block';
                    },
                },
                /* 可选配置 */
                displayText: 'blocks',
                showOverlay: 'always',
                // gutters: [ { 1: '#00FF00', 2: '#00FF00' } ], // 如果需要可启用
            };
        }),

        // 注入样式
        EditorView.theme({
            '.cm-minimap-preview': {
                '& ::-webkit-scrollbar': {
                    width: '4px',
                },
                '& ::-webkit-scrollbar-thumb': {
                    background: '#606366',
                    borderRadius: '2px',
                },
            },
        }),
    ];
}