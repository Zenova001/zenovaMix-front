// src/components/CodeEditor/scripts/plugins/CmReadOnlyCodePlugin.ts
import { EditorState, Text, StateField, StateEffect, Transaction, Extension, ChangeSet } from '@codemirror/state';
import { Decoration, WidgetType, EditorView, ViewUpdate, DecorationSet } from '@codemirror/view';

// ==============================================
// 1. 类型定义和状态管理
// ==============================================
interface ReadOnlyBlock {
    from: number;
    to: number;
    originalContent: string;
    startMarker: string;
    endMarker: string;
    collapsed?: boolean;
}

interface ReadOnlyState {
    blocks: ReadOnlyBlock[];
    decorations: DecorationSet;
    collapsedBlocks: Set<number>; // 存储折叠的块索引
}

// 创建折叠状态的effect
const toggleCollapse = StateEffect.define<{ index: number; collapsed: boolean }>();
const deleteBlockEffect = StateEffect.define<{ index: number }>();

// ==============================================
// 2. 全局View管理
// ==============================================
let editorViewRef: EditorView | null = null;

function setEditorView(view: EditorView): void {
    editorViewRef = view;
}

function getEditorView(): EditorView | null {
    return editorViewRef;
}

// ==============================================
// 3. 命令式API实现
// ==============================================
export function toggleReadOnlyBlockCollapse(index: number): void {
    const view = getEditorView();
    if (!view) return;

    const readOnly = view.state.field(readOnlyStateField);
    if (index < 0 || index >= readOnly.blocks.length) return;

    const collapsed = !readOnly.collapsedBlocks.has(index);
    view.dispatch({
        effects: toggleCollapse.of({ index, collapsed })
    });
}

export function deleteReadOnlyBlock(index: number): boolean {
    const view = getEditorView();
    if (!view) return false;

    const readOnly = view.state.field(readOnlyStateField);
    if (index < 0 || index >= readOnly.blocks.length) return false;

    const confirmDelete = window.confirm('确定要删除这个只读代码块吗？此操作不可撤销。');
    if (!confirmDelete) return false;

    const blockToDelete = readOnly.blocks[index];
    view.dispatch({
        changes: {
            from: blockToDelete.from,
            to: blockToDelete.to,
            insert: ''
        },
        userEvent: 'delete'
    });

    return true;
}

// ==============================================
// 4. 只读代码块的标记检测
// ==============================================
function detectReadOnlyBlocks(doc: Text): ReadOnlyBlock[] {
    const blocks: ReadOnlyBlock[] = [];
    const startMarkerPattern = /\/\*\*\*Cm-OnlyReadCode-START\*\*\*/g;
    const endMarkerPattern = /\*\*\*Cm-OnlyReadCode-END\*\*\*\//g;

    const markers: Array<{ type: 'start' | 'end'; pos: number; length: number }> = [];

    // 收集所有标记位置
    for (let line = 1; line <= doc.lines; line++) {
        const lineObj = doc.line(line);
        const lineText = lineObj.text;

        // 匹配 START 标记 (/***Cm-OnlyReadCode-START***/)
        startMarkerPattern.lastIndex = 0;
        let match;
        while ((match = startMarkerPattern.exec(lineText))) {
            markers.push({
                type: 'start',
                pos: lineObj.from + match.index,
                length: match[0].length
            });
        }

        // 匹配 END 标记 (/***Cm-OnlyReadCode-END***/)
        endMarkerPattern.lastIndex = 0;
        while ((match = endMarkerPattern.exec(lineText))) {
            markers.push({
                type: 'end',
                pos: lineObj.from + match.index,
                length: match[0].length
            });
        }
    }

    // 配对标记并创建只读块
    const startStack: Array<{ pos: number; length: number }> = [];
    for (const marker of markers) {
        if (marker.type === 'start') {
            startStack.push(marker);
        } else if (marker.type === 'end' && startStack.length > 0) {
            const startMarker = startStack.pop()!;
            const startPos = startMarker.pos;
            const endPos = marker.pos + marker.length;

            if (startPos < endPos) {
                // 获取完整的内容，包括标记本身
                const content = doc.sliceString(startPos, endPos);
                blocks.push({
                    from: startPos,
                    to: endPos,
                    originalContent: content,
                    startMarker: doc.sliceString(startPos, startPos + startMarker.length),
                    endMarker: doc.sliceString(marker.pos, endPos)
                });
            }
        }
    }

    return blocks;
}

// ==============================================
// 5. 可折叠只读装饰器
// ==============================================
class ReadOnlyWidget extends WidgetType {
    constructor(
        public block: ReadOnlyBlock,
        public index: number,
        public collapsed: boolean
    ) {
        super();
    }

    eq(other: ReadOnlyWidget): boolean {
        return this.block.from === other.block.from &&
            this.block.to === other.block.to &&
            this.collapsed === other.collapsed;
    }

    toDOM(): HTMLElement {
        const div = document.createElement('div');
        div.className = 'cm-readonly-block';
        div.style.position = 'relative';
        div.style.margin = '8px 0';
        div.style.padding = '0';
        div.style.borderRadius = '6px';
        div.style.backgroundColor = '#f8f9fa';
        div.style.border = '1px solid #e9ecef';
        div.style.color = '#495057';
        div.style.fontFamily = 'monospace';
        div.style.fontSize = '14px';
        div.style.lineHeight = '1.5';
        div.style.whiteSpace = 'pre-wrap';
        div.style.wordBreak = 'break-all';
        div.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';

        // 添加头部区域（包含折叠按钮、标签和删除按钮）
        const header = document.createElement('div');
        header.style.display = 'flex';
        header.style.alignItems = 'center';
        header.style.justifyContent = 'space-between';
        header.style.padding = '8px 12px';
        header.style.backgroundColor = '#f1f3f5';
        header.style.borderBottom = '1px solid #e9ecef';
        header.style.borderRadius = '6px 6px 0 0';
        header.style.cursor = 'pointer';

        // 左侧：折叠按钮 + 锁定图标 + 标签
        const leftSection = document.createElement('div');
        leftSection.style.display = 'flex';
        leftSection.style.alignItems = 'center';

        // 折叠/展开按钮
        const toggleButton = document.createElement('button');
        toggleButton.textContent = this.collapsed ? '▶' : '▼';
        toggleButton.style.width = '16px';
        toggleButton.style.height = '16px';
        toggleButton.style.padding = '0';
        toggleButton.style.marginRight = '8px';
        toggleButton.style.backgroundColor = 'transparent';
        toggleButton.style.border = 'none';
        toggleButton.style.cursor = 'pointer';
        toggleButton.style.fontSize = '12px';
        toggleButton.style.display = 'flex';
        toggleButton.style.alignItems = 'center';
        toggleButton.style.justifyContent = 'center';
        toggleButton.title = this.collapsed ? '展开' : '折叠';

        // 锁定图标和标签
        const lockIcon = document.createElement('div');
        lockIcon.style.display = 'flex';
        lockIcon.style.alignItems = 'center';
        lockIcon.style.color = '#6c757d';
        lockIcon.style.fontSize = '12px';

        const iconSpan = document.createElement('span');
        iconSpan.textContent = '🔒';
        iconSpan.style.marginRight = '6px';

        const labelSpan = document.createElement('span');
        labelSpan.textContent = '只读代码块';
        labelSpan.style.fontWeight = '500';

        lockIcon.appendChild(iconSpan);
        lockIcon.appendChild(labelSpan);

        leftSection.appendChild(toggleButton);
        leftSection.appendChild(lockIcon);

        // 右侧：删除按钮
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '删除';
        deleteButton.style.padding = '2px 8px';
        deleteButton.style.backgroundColor = '#dc3545';
        deleteButton.style.color = 'white';
        deleteButton.style.border = 'none';
        deleteButton.style.borderRadius = '4px';
        deleteButton.style.fontSize = '11px';
        deleteButton.style.cursor = 'pointer';
        deleteButton.style.transition = 'background-color 0.2s';
        deleteButton.title = '删除此只读代码块';

        // 删除按钮悬停效果
        deleteButton.addEventListener('mouseenter', () => {
            deleteButton.style.backgroundColor = '#c82333';
        });

        deleteButton.addEventListener('mouseleave', () => {
            deleteButton.style.backgroundColor = '#dc3545';
        });

        header.appendChild(leftSection);
        header.appendChild(deleteButton);

        // 添加内容区域
        const contentDiv = document.createElement('div');
        contentDiv.style.position = 'relative';
        contentDiv.style.padding = '12px';
        contentDiv.style.backgroundColor = '#ffffff';
        contentDiv.style.borderRadius = '0 0 6px 6px';
        contentDiv.style.display = this.collapsed ? 'none' : 'block';

        // 处理内容，为标记添加特殊样式
        const pre = document.createElement('pre');
        pre.style.margin = '0';
        pre.style.padding = '0';
        pre.style.fontFamily = 'inherit';
        pre.style.fontSize = 'inherit';
        pre.style.lineHeight = 'inherit';
        pre.style.color = 'inherit';

        // 创建语法高亮的内容
        const codeLines = this.block.originalContent.split('\n');
        const highlightedLines = codeLines.map(line => {
            if (line.includes('Cm-OnlyReadCode-START')) {
                return `<span style="color: #d63384; font-weight: bold;">${escapeHtml(line)}</span>`;
            } else if (line.includes('Cm-OnlyReadCode-END')) {
                return `<span style="color: #d63384; font-weight: bold;">${escapeHtml(line)}</span>`;
            } else if (line.trim() === '/***' || line.trim() === '***/') {
                return `<span style="color: #6c757d; font-style: italic;">${escapeHtml(line)}</span>`;
            } else {
                return escapeHtml(line);
            }
        });

        pre.innerHTML = highlightedLines.join('\n');
        contentDiv.appendChild(pre);

        // 添加提示信息
        const tooltip = document.createElement('div');
        tooltip.style.position = 'absolute';
        tooltip.style.top = '-24px';
        tooltip.style.right = '12px';
        tooltip.style.padding = '4px 8px';
        tooltip.style.backgroundColor = '#6c757d';
        tooltip.style.color = 'white';
        tooltip.style.fontSize = '11px';
        tooltip.style.borderRadius = '4px';
        tooltip.style.opacity = '0';
        tooltip.style.transition = 'opacity 0.2s';
        tooltip.textContent = '不可编辑，可复制';

        contentDiv.appendChild(tooltip);

        // 鼠标悬停显示提示
        contentDiv.addEventListener('mouseenter', () => {
            tooltip.style.opacity = '1';
        });

        contentDiv.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });

        // 折叠/展开事件
        toggleButton.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleReadOnlyBlockCollapse(this.index);
        });

        header.addEventListener('click', (e) => {
            // 只有点击头部区域（非按钮）才触发折叠
            if (e.target !== deleteButton && e.target !== toggleButton) {
                toggleReadOnlyBlockCollapse(this.index);
            }
        });

        // 删除事件
        deleteButton.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteReadOnlyBlock(this.index);
        });

        div.appendChild(header);
        div.appendChild(contentDiv);

        return div;
    }

    ignoreEvent(): boolean {
        return true; // 忽略所有事件，除了我们自己绑定的事件
    }
}

// HTML转义函数
function escapeHtml(unsafe: string): string {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ==============================================
// 6. 状态字段管理
// ==============================================
const readOnlyStateField = StateField.define<ReadOnlyState>({
    create(state: EditorState): ReadOnlyState {
        const blocks = detectReadOnlyBlocks(state.doc);
        return {
            blocks,
            decorations: createReadOnlyDecorations(blocks, new Set()),
            collapsedBlocks: new Set()
        };
    },

    update(prev: ReadOnlyState, tr: Transaction): ReadOnlyState {
        let blocks = prev.blocks;
        let collapsedBlocks = new Set(prev.collapsedBlocks);
        let changes: { from: number; to: number; insert: string }[] = [];

        // 处理折叠状态切换
        for (const effect of tr.effects) {
            if (effect.is(toggleCollapse)) {
                const { index, collapsed } = effect.value;
                if (collapsed) {
                    collapsedBlocks.add(index);
                } else {
                    collapsedBlocks.delete(index);
                }
            } else if (effect.is(deleteBlockEffect)) {
                const { index } = effect.value;
                if (blocks[index]) {
                    const blockToDelete = blocks[index];
                    // 记录要删除的内容
                    changes.push({
                        from: blockToDelete.from,
                        to: blockToDelete.to,
                        insert: ''
                    });
                }
            }
        }

        // 如果有删除操作，应用更改
        if (changes.length > 0 && tr.docChanged) {
            // 文档已经被更改，重新检测只读块
            blocks = detectReadOnlyBlocks(tr.newDoc);
            // 重置折叠状态
            collapsedBlocks = new Set();
        } else if (changes.length > 0) {
            // 如果文档没有被更改，但有删除操作，说明是第一次处理这个effect
            // 我们需要在下一次更新中处理
            return prev;
        }

        // 如果文档发生变化，重新检测只读块
        if (tr.docChanged && changes.length === 0) {
            blocks = detectReadOnlyBlocks(tr.newDoc);
            // 重置折叠状态
            collapsedBlocks = new Set();
        }

        return {
            blocks,
            decorations: createReadOnlyDecorations(blocks, collapsedBlocks),
            collapsedBlocks
        };
    },

    provide(field: StateField<ReadOnlyState>): Extension {
        return EditorView.decorations.from(field, state => state.decorations);
    }
});

function createReadOnlyDecorations(blocks: ReadOnlyBlock[], collapsedBlocks: Set<number>): DecorationSet {
    const decorations: Array<{ from: number; to: number; value: Decoration }> = [];

    for (let i = 0; i < blocks.length; i++) {
        const block = blocks[i];
        const collapsed = collapsedBlocks.has(i);

        // 创建隐藏原始内容的装饰器
        const hideDeco = Decoration.replace({
            widget: new ReadOnlyWidget(block, i, collapsed),
            inclusive: true
        });

        decorations.push(
            hideDeco.range(block.from, block.to)
        );
    }

    return Decoration.set(decorations);
}

// ==============================================
// 7. 事件过滤（阻止编辑）
// ==============================================
function isInReadOnlyBlock(state: EditorState, pos: number): boolean {
    const readOnly = state.field(readOnlyStateField);
    return readOnly.blocks.some(block => pos >= block.from && pos <= block.to);
}

const readOnlyEventFilter = EditorView.domEventHandlers({
    mousedown(event: MouseEvent, view: EditorView): boolean {
        const target = event.target as HTMLElement;
        // 如果点击在只读装饰器上，但不是按钮，则阻止事件
        if (target.closest('.cm-readonly-block') &&
            !target.closest('button') &&
            !target.closest('.cm-readonly-block > div:first-child')) {
            return true;
        }
        return false;
    },

    keydown(event: KeyboardEvent, view: EditorView): boolean {
        const { state } = view;
        const { selection } = state;

        // 检查是否有选区在只读块内
        if (selection.ranges.some(range =>
            isInReadOnlyBlock(state, range.from) ||
            isInReadOnlyBlock(state, range.to)
        )) {
            // 允许复制，但阻止其他编辑操作
            if (event.ctrlKey && event.key === 'c') {
                return false;
            }
            return true;
        }
        return false;
    }
});

// ==============================================
// 8. 替换只读代码块的方法
// ==============================================
interface ReplaceReadOnlyOptions {
    fromBlockIndex?: number;
    fromMarkerText?: string;
    newContent: string;
    preserveMarkers?: boolean;
}

export function replaceReadOnlyCode(view: EditorView, options: ReplaceReadOnlyOptions): boolean {
    const { state } = view;
    const readOnly = state.field(readOnlyStateField);
    const {
        fromBlockIndex,
        fromMarkerText,
        newContent,
        preserveMarkers = true
    } = options;

    let targetBlock: ReadOnlyBlock | undefined;
    let targetIndex: number = -1;

    // 根据索引查找
    if (fromBlockIndex !== undefined && fromBlockIndex >= 0 && fromBlockIndex < readOnly.blocks.length) {
        targetBlock = readOnly.blocks[fromBlockIndex];
        targetIndex = fromBlockIndex;
    }
    // 根据标记文本查找
    else if (fromMarkerText) {
        targetIndex = readOnly.blocks.findIndex(block =>
            block.originalContent.includes(fromMarkerText)
        );
        targetBlock = targetIndex !== -1 ? readOnly.blocks[targetIndex] : undefined;
    }
    // 默认替换第一个块
    else if (readOnly.blocks.length > 0) {
        targetBlock = readOnly.blocks[0];
        targetIndex = 0;
    }

    if (!targetBlock || targetIndex === -1) {
        console.warn('未找到目标只读代码块');
        return false;
    }

    let contentToInsert = newContent;

    // 如果需要保留标记
    if (preserveMarkers) {
        // 检查新内容是否已经包含标记
        const hasStartMarker = newContent.includes(targetBlock.startMarker);
        const hasEndMarker = newContent.includes(targetBlock.endMarker);

        if (!hasStartMarker || !hasEndMarker) {
            // 如果没有标记，则添加完整的标记包裹
            contentToInsert = `${targetBlock.startMarker}\n${newContent}\n${targetBlock.endMarker}`;
        }
    }

    // 创建新的事务来替换内容
    const transaction = state.update({
        changes: {
            from: targetBlock.from,
            to: targetBlock.to,
            insert: contentToInsert
        },
        userEvent: 'replace'
    });

    view.dispatch(transaction);
    return true;
}

// ==============================================
// 9. 辅助方法
// ==============================================
export function getReadOnlyBlocks(view: EditorView): ReadOnlyBlock[] {
    return view.state.field(readOnlyStateField).blocks;
}

export function clearAllReadOnlyBlocks(view: EditorView): boolean {
    const { state } = view;
    const readOnly = state.field(readOnlyStateField);

    if (readOnly.blocks.length === 0) {
        return false;
    }

    // 显示确认对话框（使用window.confirm避免ESLint错误）
    const confirmClear = window.confirm(`确定要删除所有 ${readOnly.blocks.length} 个只读代码块吗？此操作不可撤销。`);

    if (!confirmClear) {
        return false;
    }

    // 按从后往前的顺序删除，避免位置偏移问题
    const changes = readOnly.blocks
        .sort((a, b) => b.from - a.from)
        .map(block => ({
            from: block.from,
            to: block.to,
            insert: ''
        }));

    const transaction = state.update({
        changes,
        userEvent: 'delete'
    });

    view.dispatch(transaction);
    return true;
}

// ==============================================
// 10. 插件配置和导出
// ==============================================
export interface CmReadOnlyCodeOptions {
    // 自定义只读块样式
    style?: React.CSSProperties;
    // 是否显示锁定图标
    showLockIcon?: boolean;
    // 自定义锁定图标
    lockIcon?: string;
    // 是否显示标签
    showLabel?: boolean;
    // 默认是否折叠
    defaultCollapsed?: boolean;
}

export function CmReadOnlyCodePlugin(options: CmReadOnlyCodeOptions = {}): Extension {
    const {
        showLockIcon = true,
        lockIcon = '🔒',
        showLabel = true,
        defaultCollapsed = false
    } = options;

    return [
        readOnlyStateField,
        readOnlyEventFilter,
        // 保存view引用
        EditorView.updateListener.of(update => {
            setEditorView(update.view);
        }),
        EditorView.theme({
            '.cm-readonly-block': {
                position: 'relative',
                margin: '8px 0',
                borderRadius: '6px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #e9ecef',
                color: '#495057',
                fontFamily: 'monospace',
                fontSize: '14px',
                lineHeight: '1.5',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                userSelect: 'text' // 允许选择文本进行复制
            },
            '.cm-readonly-block:hover': {
                borderColor: '#dee2e6',
                transition: 'border-color 0.2s'
            }
        }),
        // 添加自定义CSS变量支持
        EditorView.baseTheme({
            '&': {
                '--cm-readonly-bg': '#f8f9fa',
                '--cm-readonly-header-bg': '#f1f3f5',
                '--cm-readonly-border': '#e9ecef',
                '--cm-readonly-text': '#495057',
                '--cm-readonly-marker': '#d63384',
                '--cm-readonly-comment': '#6c757d'
            }
        })
    ];
}

// ==============================================
// 11. 删除块的命令
// ==============================================
export function deleteReadOnlyBlockAt(view: EditorView, index: number): boolean {
    const readOnly = view.state.field(readOnlyStateField);
    if (index < 0 || index >= readOnly.blocks.length) {
        return false;
    }

    const blockToDelete = readOnly.blocks[index];
    const transaction = view.state.update({
        changes: {
            from: blockToDelete.from,
            to: blockToDelete.to,
            insert: ''
        },
        userEvent: 'delete'
    });

    view.dispatch(transaction);
    return true;
}

// ==============================================
// 12. 导出类型定义
// ==============================================
// export type { ReadOnlyBlock, ReadOnlyState };