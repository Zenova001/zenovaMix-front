// src/components/CodeEditor/scripts/plugins/CmFoldCodePlugin.ts
import { EditorState, Text } from '@codemirror/state';
import { Decoration, WidgetType, EditorView } from '@codemirror/view';
// 仅使用 @codemirror/language 的 foldGutter 和 foldService
import { foldGutter, foldService } from '@codemirror/language';
// import type { FoldFinder } from '@codemirror/language';
import type { Extension } from '@codemirror/state';


type FoldFinder = (state: EditorState, pos: number) => { from: number; to: number; placeholder?: Decoration } | null;

// ==============================================
// 1. 折叠占位符组件（复用之前逻辑，确保显示正常）
// ==============================================
class FoldPlaceholder extends WidgetType {
    constructor(public lineCount: number) {
        super();
    }

    eq(other: FoldPlaceholder): boolean {
        return this.lineCount === other.lineCount;
    }

    toDOM(): HTMLElement {
        const div = document.createElement('div');
        div.className = 'cm-fold-placeholder';
        div.textContent = `📌 折叠内容（${this.lineCount} 行）`;
        return div;
    }

    ignoreEvent(): boolean {
        return false;
    }
}

// ==============================================
// 2. 自定义标记折叠检测器（适配 @codemirror/language 的 FoldFinder 接口）
// 接口要求：(state: EditorState, pos: number) => { from: number; to: number; placeholder?: Decoration } | null
// ==============================================
const createCustomMarkerFinder = (allowNesting = true): FoldFinder => {
    return (state: EditorState, pos: number) => {
        const doc = state.doc;
        // 优化正则：匹配任意位置的自定义标记（支持注释内、前后有字符）
        const startMarker = /\*\*\*Cm-FoldCode-START\*\*\*/g;
        const endMarker = /\*\*\*Cm-FoldCode-END\*\*\*/g;

        // 步骤1：收集所有标记的行号和位置
        const markers: Array<{ type: 'start' | 'end'; line: number; pos: number }> = [];
        for (let lineIndex = 0; lineIndex < doc.lines; lineIndex++) {
            const lineObj = doc.line(lineIndex + 1); // CodeMirror 行号从1开始
            const lineText = lineObj.text;

            // 匹配 START 标记（重置正则避免连续匹配失败）
            startMarker.lastIndex = 0;
            if (startMarker.test(lineText)) {
                markers.push({
                    type: 'start',
                    line: lineIndex,
                    pos: lineObj.from + (lineText.match(startMarker)?.index || 0)
                });
            }

            // 匹配 END 标记
            endMarker.lastIndex = 0;
            if (endMarker.test(lineText)) {
                markers.push({
                    type: 'end',
                    line: lineIndex,
                    pos: lineObj.from + (lineText.match(endMarker)?.index || 0)
                });
            }
        }

        // 步骤2：配对 START/END 标记（支持嵌套，用栈实现）
        const foldBlocks: Array<{ startLine: number; endLine: number }> = [];
        const startStack: number[] = [];
        for (const marker of markers) {
            if (marker.type === 'start') {
                startStack.push(marker.line);
            } else if (marker.type === 'end' && startStack.length > 0) {
                const startLine = startStack.pop()!;
                const endLine = marker.line;
                // 只保留有效配对（START 在 END 之前，且不是同一行）
                if (startLine < endLine) {
                    foldBlocks.push({ startLine, endLine });
                    if (!allowNesting) break; // 禁用嵌套时，配对后停止
                }
            }
        }

        // 步骤3：匹配当前位置，返回折叠范围（仅当点击 START 标记行时生效）
        for (const block of foldBlocks) {
            const { startLine, endLine } = block;
            const startLineObj = doc.line(startLine + 1);
            const endLineObj = doc.line(endLine + 1);

            // 折叠范围：START 标记行的结尾 → END 标记行的开头（不包含标记本身）
            const foldFrom = startLineObj.to;
            const foldTo = endLineObj.from;

            // 校验：1. 当前位置在 START 标记行内；2. 折叠范围有效（from < to）
            if (pos >= startLineObj.from && pos <= startLineObj.to && foldFrom < foldTo) {
                // 计算折叠行数（用于占位符显示）
                const foldLineCount = endLine - startLine - 1;
                return {
                    from: foldFrom,
                    to: foldTo,
                    placeholder: Decoration.widget({
                        widget: new FoldPlaceholder(foldLineCount),
                        side: -1 // 占位符显示在折叠范围左侧
                    })
                };
            }
        }

        // 无匹配标记时，返回 null（不影响默认语法折叠，可选）
        return null;
    };
};

// ==============================================
// 3. 插件配置 + 导出（仅依赖 @codemirror/language）
// ==============================================
export interface CmFoldCodeOptions {
    allowNesting?: boolean; // 是否允许嵌套折叠（默认 true）
    gutterMarker?: (open: boolean) => HTMLElement; // 自定义折叠图标（可选）
}

export function CmFoldCodePlugin(options: CmFoldCodeOptions = {}): Extension {
    const {
        allowNesting = true,
        gutterMarker = (open: boolean) => {  // ✅ 修复：显式返回 Element 类型
            const icon = document.createElement('span');
            icon.textContent = open ? '⊟' : '⊞';
            icon.style.cursor = 'pointer';
            icon.style.color = '#999';
            return icon;
        }
    } = options;

    // 🔴 核心：配置 foldService，注入自定义标记检测器
    // const customFoldService = foldService.configure({
    //     // 替换默认的语法折叠检测器，使用自定义标记检测器
    //     finder: createCustomMarkerFinder(allowNesting),
    //     // 保留默认折叠行为（可选：如果需要同时支持语法折叠+自定义标记折叠，解开下面注释）
    //     // fallback: true // 无自定义标记时，使用默认语法折叠
    // });
    const customFoldService = foldService.of(createCustomMarkerFinder(allowNesting));


    return [
        customFoldService, // 注册自定义折叠服务
        // foldGutter({
        //     // 配置 foldGutter 的图标（适配 @codemirror/language 的 foldGutter 接口）
        //     marker: gutterMarker,
        //     openText: '⊟', // 备用文本（marker 优先级更高）
        //     closedText: '⊞'
        // }),
        // foldGutter({
        //     marker: gutterMarker, // ✅ 类型已兼容
        // }),
        // 样式适配：确保图标和占位符可见（兼容 @codemirror/language 的 gutter 结构）
        EditorView.theme({
            '.cm-foldmarker': {
                cursor: 'pointer',
                marginRight: '6px',
                color: '#999',
                fontSize: '14px',
                display: 'inline-block' // 避免图标被隐藏
            },
            '.cm-fold-placeholder': {
                display: 'inline-block',
                padding: '2px 8px',
                margin: '0 4px',
                color: '#666',
                background: '#f5f5f5',
                border: '1px dashed #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                userSelect: 'none',
                fontSize: '14px'
            },
            '.cm-line': {
                minHeight: '20px' // 确保折叠行不被压缩
            }
        })
    ];
}