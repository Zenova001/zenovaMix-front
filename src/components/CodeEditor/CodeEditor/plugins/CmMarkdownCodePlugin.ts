// src/components/CodeEditor/scripts/plugins/CmReadOnlyCodePlugin.ts
import { EditorState, Text, StateField, StateEffect, Transaction, Extension, ChangeSet } from '@codemirror/state';
import { Decoration, WidgetType, EditorView, ViewUpdate, DecorationSet } from '@codemirror/view';
import {marked} from "marked";
import 'github-markdown-css';
import {notification} from "antd";

// ==============================================
// 1. 类型定义和状态管理
// ==============================================
// 修改类型定义部分，添加显示模式枚举和状态
// ==============================================
// 1. 类型定义和状态管理
// ==============================================
export enum DisplayMode {
    MARKDOWN = 'markdown',
    SOURCE = 'source'
}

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
    displayMode: DisplayMode; // 新增：显示模式
}

// 创建折叠状态的effect
const toggleCollapse = StateEffect.define<{ index: number; collapsed: boolean }>();
const deleteBlockEffect = StateEffect.define<{ index: number }>();
const isCanDelete = StateEffect.define<{ isCanDelete: boolean; }>();
const toggleDisplayMode = StateEffect.define<{ mode: DisplayMode }>(); // 新增：切换显示模式的effect

function MarkdownToHTML(markdown: string) {
    const html = marked.parse(markdown); // 使用 parse 并确保其为同步返回 string
    return { __html: html as string };
}

// 新增：切换显示模式的命令
export function toggleReadOnlyBlockDisplayMode(mode?: DisplayMode): void {
    const view = getEditorView();
    if (!view) return;

    const readOnly = view.state.field(readOnlyStateField);
    const newMode = mode || (readOnly.displayMode === DisplayMode.MARKDOWN ? DisplayMode.SOURCE : DisplayMode.MARKDOWN);

    view.dispatch({
        effects: toggleDisplayMode.of({ mode: newMode })
    });
}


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

function deleteReadOnlyBlock(index: number): boolean {
    const view = getEditorView();
    if (!view) return false;

    const readOnly = view.state.field(readOnlyStateField);
    if (index < 0 || index >= readOnly.blocks.length) return false;

    const selection = view.state.selection.main;
    if(selection.from === 0 && selection.to === 0){
        // alert("光标不在编辑器内，不可进行删除！");
        notification.warning({
            message: '操作受限',
            description: '光标不在编辑器内，不可进行删除！',
            placement: 'topRight',
            duration: 3
        });
        return false;
    }

    const confirmDelete = window.confirm('确定要删除这个只读代码块吗？此操作不可撤销。');
    if (!confirmDelete) return false;

    const blockToDelete = readOnly.blocks[index];

    // 修改：直接删除而不添加额外效果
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
    const startMarkerPattern = /\/\*\*\*Cm-Markdown-START\*\*\*/g;
    const endMarkerPattern = /\*\*\*Cm-Markdown-END\*\*\*\//g;

    const markers: Array<{ type: 'start' | 'end'; pos: number; length: number }> = [];

    // 收集所有标记位置
    for (let line = 1; line <= doc.lines; line++) {
        const lineObj = doc.line(line);
        const lineText = lineObj.text;

        // 匹配 START 标记 (/***Cm-Markdown-START***/)
        startMarkerPattern.lastIndex = 0;
        let match;
        while ((match = startMarkerPattern.exec(lineText))) {
            markers.push({
                type: 'start',
                pos: lineObj.from + match.index,
                length: match[0].length
            });
        }

        // 匹配 END 标记 (/***Cm-Markdown-END***/)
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

/***Cm-Markdown-Title#XXX***/
/**
 * 识别格式并提取标题
 * @param lineText 要检测的行文本
 * @returns 提取到的标题，如果没有匹配项则返回null
 */
function extractReadOnlyBlockTitle(lineText: string): string | null {
    const titlePattern = /\/\*\*\*Cm-Markdown-Title#([^*]+)\*\*\*\//;
    const match = lineText.match(titlePattern);

    return match ? match[1] : null; // 返回捕获组中的XXX部分
}

// ==============================================
// 5. 只读块头部装饰器（展开状态）
// ==============================================
class ReadOnlyHeaderWidget extends WidgetType {
    constructor(
        public block: ReadOnlyBlock,
        public index: number,
        public collapsed: boolean,
        public displayMode: DisplayMode // 新增：当前显示模式
    ) {
        super();
    }

    eq(other: ReadOnlyHeaderWidget): boolean {
        return this.block.from === other.block.from &&
            this.block.to === other.block.to &&
            this.collapsed === other.collapsed &&
            this.displayMode === other.displayMode; // 比较显示模式
    }

    toDOM(): HTMLElement {
        const div = document.createElement('div');
        div.className = 'cm-readonly-header';
        div.style.display = 'flex';
        div.style.alignItems = 'center';
        div.style.justifyContent = 'space-between';
        div.style.backgroundColor = 'rgba(241,243,245,0.3)';
        div.style.borderRadius = '6px 6px 0 0';
        div.style.cursor = 'pointer';
        div.style.border = '1px solid #e9ecef';
        div.style.borderBottom = 'none';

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
        const lineCount = this.block.originalContent.split('\n').length;
        labelSpan.textContent = `只读代码块（${lineCount}行）`;
        labelSpan.style.color = '#61afef';
        labelSpan.style.fontWeight = '500';

        const title = extractReadOnlyBlockTitle(this.block.originalContent);
        if (title) {
            labelSpan.textContent = `${title}（${lineCount}行）`;
        }

        lockIcon.appendChild(iconSpan);
        lockIcon.appendChild(labelSpan);

        leftSection.appendChild(toggleButton);
        leftSection.appendChild(lockIcon);

        // 右侧：显示模式切换按钮 + 删除按钮
        const rightSection = document.createElement('div');
        rightSection.style.display = 'flex';
        rightSection.style.alignItems = 'center';

        // 新增：显示模式切换按钮
        const modeToggleButton = document.createElement('button');
        modeToggleButton.textContent = this.displayMode === DisplayMode.MARKDOWN ? '查看源码' : '查看效果';
        modeToggleButton.style.padding = '2px 8px';
        modeToggleButton.style.backgroundColor = '#17a2b8';
        modeToggleButton.style.color = 'white';
        modeToggleButton.style.border = 'none';
        modeToggleButton.style.borderRadius = '4px';
        modeToggleButton.style.fontSize = '11px';
        modeToggleButton.style.cursor = 'pointer';
        modeToggleButton.style.transition = 'background-color 0.2s';
        modeToggleButton.style.marginRight = '8px';
        modeToggleButton.title = this.displayMode === DisplayMode.MARKDOWN ? '切换到源码视图' : '切换到Markdown渲染视图';

        // 显示模式切换按钮悬停效果
        modeToggleButton.addEventListener('mouseenter', () => {
            modeToggleButton.style.backgroundColor = '#138496';
        });

        modeToggleButton.addEventListener('mouseleave', () => {
            modeToggleButton.style.backgroundColor = '#17a2b8';
        });

        // 删除按钮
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

        rightSection.appendChild(modeToggleButton);
        rightSection.appendChild(deleteButton);

        leftSection.appendChild(rightSection);
        div.appendChild(leftSection);

        // 折叠/展开事件
        toggleButton.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleReadOnlyBlockCollapse(this.index);
        });

        // 显示模式切换事件
        modeToggleButton.addEventListener('click', (e) => {
            e.stopPropagation();
            const newMode = this.displayMode === DisplayMode.MARKDOWN ? DisplayMode.SOURCE : DisplayMode.MARKDOWN;
            toggleReadOnlyBlockDisplayMode(newMode);
        });

        div.addEventListener('click', (e) => {
            // 只有点击头部区域（非按钮）才触发折叠
            if (e.target !== deleteButton && e.target !== toggleButton && e.target !== modeToggleButton) {
                toggleReadOnlyBlockCollapse(this.index);
            }
        });

        // 删除事件
        deleteButton.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteReadOnlyBlock(this.index);
        });

        return div;
    }

    ignoreEvent(): boolean {
        return true; // 忽略所有事件，除了我们自己绑定的事件
    }
}

// ==============================================
// 6. 折叠状态占位符装饰器
// ==============================================
class ReadOnlyCollapsedWidget extends WidgetType {
    constructor(
        public block: ReadOnlyBlock,
        public index: number,
        public displayMode: DisplayMode = DisplayMode.MARKDOWN // 新增：当前显示模式
    ) {
        super();
    }

    eq(other: ReadOnlyCollapsedWidget): boolean {
        return this.block.from === other.block.from &&
            this.block.to === other.block.to &&
            this.displayMode === other.displayMode; // 比较显示模式
    }

    toDOM(): HTMLElement {
        const div = document.createElement('div');
        div.className = 'cm-readonly-collapsed';
        div.style.position = 'relative';
        div.style.borderRadius = '6px';
        div.style.backgroundColor = 'rgba(241,243,245,0.3)';
        div.style.border = '1px solid #e9ecef';
        div.style.color = '#495057';
        div.style.fontFamily = 'monospace';
        div.style.fontSize = '14px';
        div.style.lineHeight = '1.5';
        div.style.cursor = 'pointer';

        // 内容区域
        const content = document.createElement('div');
        content.style.display = 'flex';
        content.style.alignItems = 'center';
        content.style.justifyContent = 'space-between';
        content.style.padding = '8px 12px';

        // 左侧：折叠按钮 + 标签
        const leftSection = document.createElement('div');
        leftSection.style.display = 'flex';
        leftSection.style.alignItems = 'center';

        // 折叠按钮
        const toggleButton = document.createElement('button');
        toggleButton.textContent = '▶';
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
        toggleButton.title = '展开';

        // 标签
        const label = document.createElement('div');
        label.style.display = 'flex';
        label.style.alignItems = 'center';
        label.style.color = '#6c757d';
        label.style.fontSize = '12px';

        const iconSpan = document.createElement('span');
        iconSpan.textContent = '🔒';
        iconSpan.style.marginRight = '6px';

        const textSpan = document.createElement('span');
        const lineCount = this.block.originalContent.split('\n').length;

        // 根据显示模式显示不同的文本
        if (this.displayMode === DisplayMode.SOURCE) {
            textSpan.textContent = `源码内容（${lineCount}行）`;
        } else {
            textSpan.textContent = `只读代码块（${lineCount}行）`;
        }

        textSpan.style.color = '#61afef';

        const title = extractReadOnlyBlockTitle(this.block.originalContent);
        if (title) {
            textSpan.textContent = `${title}（${lineCount}行）`;
        }

        label.appendChild(iconSpan);
        label.appendChild(textSpan);

        leftSection.appendChild(toggleButton);
        leftSection.appendChild(label);

        // 右侧：显示模式切换按钮 + 删除按钮
        const rightSection = document.createElement('div');
        rightSection.style.display = 'flex';
        rightSection.style.alignItems = 'center';

        // 新增：显示模式切换按钮
        const modeToggleButton = document.createElement('button');
        modeToggleButton.textContent = this.displayMode === DisplayMode.MARKDOWN ? '查看源码' : '查看效果';
        modeToggleButton.style.padding = '2px 8px';
        modeToggleButton.style.backgroundColor = '#17a2b8';
        modeToggleButton.style.color = 'white';
        modeToggleButton.style.border = 'none';
        modeToggleButton.style.borderRadius = '4px';
        modeToggleButton.style.fontSize = '11px';
        modeToggleButton.style.cursor = 'pointer';
        modeToggleButton.style.transition = 'background-color 0.2s';
        modeToggleButton.style.marginRight = '8px';
        modeToggleButton.title = this.displayMode === DisplayMode.MARKDOWN ? '切换到源码视图' : '切换到Markdown渲染视图';

        // 显示模式切换按钮悬停效果
        modeToggleButton.addEventListener('mouseenter', () => {
            modeToggleButton.style.backgroundColor = '#138496';
        });

        modeToggleButton.addEventListener('mouseleave', () => {
            modeToggleButton.style.backgroundColor = '#17a2b8';
        });

        // 删除按钮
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

        rightSection.appendChild(modeToggleButton);
        rightSection.appendChild(deleteButton);

        leftSection.appendChild(rightSection);
        content.appendChild(leftSection);
        div.appendChild(content);

        // 展开事件
        toggleButton.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleReadOnlyBlockCollapse(this.index);
        });

        // 显示模式切换事件
        modeToggleButton.addEventListener('click', (e) => {
            e.stopPropagation();
            const newMode = this.displayMode === DisplayMode.MARKDOWN ? DisplayMode.SOURCE : DisplayMode.MARKDOWN;
            toggleReadOnlyBlockDisplayMode(newMode);
        });

        div.addEventListener('click', (e) => {
            // 只有点击非按钮区域才触发展开
            if (e.target !== deleteButton && e.target !== toggleButton && e.target !== modeToggleButton) {
                toggleReadOnlyBlockCollapse(this.index);
            }
        });

        // 删除事件
        deleteButton.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteReadOnlyBlock(this.index);
        });

        return div;
    }

    ignoreEvent(): boolean {
        return true; // 忽略所有事件，除了我们自己绑定的事件
    }
}

// ==============================================
// 7. 只读内容容器装饰器
// ==============================================
class ReadOnlyContentContainerWidget extends WidgetType {
    constructor(
        public block: ReadOnlyBlock,
        public displayMode: DisplayMode
    ) {
        super();
    }

    eq(other: ReadOnlyContentContainerWidget): boolean {
        return this.block.from === other.block.from &&
            this.block.to === other.block.to &&
            this.displayMode === other.displayMode;
    }

    toDOM(): HTMLElement {
        const div = document.createElement('div');

        // 根据显示模式设置不同的类名和样式
        if (this.displayMode === DisplayMode.SOURCE) {
            // 源码模式：使用与 CmReadOnlyCodePlugin.ts 类似的样式
            div.className = 'cm-readonly-content-container';
            div.style.position = 'relative';
            // div.style.padding = '12px';
            // div.style.backgroundColor = '#ffffff';
            div.style.border = '1px solid #e9ecef';
            // div.style.borderTop = 'none';
            // div.style.borderRadius = '0 0 6px 6px';
            // div.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
            // div.style.whiteSpace = 'pre-wrap';
            // div.style.fontFamily = 'monospace';
            // div.style.fontSize = '14px';
            // div.style.lineHeight = '1.5';
            // div.style.color = '#333';

            // // 提取源码内容（保留原始格式，移除标记）
            // const contentWithoutMarkers = this.block.originalContent
            //     .replace(this.block.startMarker, '')
            //     .replace(this.block.endMarker, '')
            //     .trim();
            // div.textContent = contentWithoutMarkers;
        } else {
            // Markdown模式
            div.className = 'cm-readonly-content-container markdown-body';
            div.style.position = 'relative';
            div.style.padding = '16px';
            div.style.backgroundColor = '#ffffff';
            div.style.border = '1px solid #e9ecef';
            div.style.borderTop = 'none';
            div.style.borderRadius = '0 0 6px 6px';
            div.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
            div.style.color = '#333';

            const startMarkerPattern = /\/\*\*\*Cm-Markdown-START\*\*\*\//;
            const endMarkerPattern = /\/\*\*\*Cm-Markdown-END\*\*\*\//;
            const titlePattern = /\/\*\*\*Cm-Markdown-Title#([^*]+)\*\*\*\//;
            // 提取Markdown内容（移除标记）
            const contentWithoutMarkers = this.block.originalContent
                // .replace(this.block.startMarker, '')
                // .replace(this.block.endMarker, '')
                .replace(startMarkerPattern, '')
                .replace(endMarkerPattern, '')
                .replace(titlePattern, '')  // 移除标题标记
                .trim();

            // 转换为HTML并设置内容
            try {
                div.innerHTML = MarkdownToHTML(contentWithoutMarkers).__html;
            } catch (error) {
                console.error('Markdown渲染错误:', error);
                div.textContent = 'Markdown渲染失败';
            }
        }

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
        tooltip.textContent = this.displayMode === DisplayMode.SOURCE ? '源码模式 - 可复制' : 'Markdown渲染';

        div.appendChild(tooltip);

        // 鼠标悬停显示提示
        div.addEventListener('mouseenter', () => {
            tooltip.style.opacity = '1';
        });

        div.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });

        return div;
    }

    ignoreEvent(event: Event): boolean {
        // 允许复制事件
        if (event instanceof ClipboardEvent && event.type === 'copy') {
            return false;
        }
        return true;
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
// 8. 状态字段管理
// ==============================================
const readOnlyStateField = StateField.define<ReadOnlyState>({
    create(state: EditorState): ReadOnlyState {
        const blocks = detectReadOnlyBlocks(state.doc);
        return {
            blocks,
            decorations: createReadOnlyDecorations(blocks, new Set(), DisplayMode.MARKDOWN), // 默认使用Markdown模式
            collapsedBlocks: new Set(),
            displayMode: DisplayMode.MARKDOWN // 默认使用Markdown模式
        };
    },

    update(prev: ReadOnlyState, tr: Transaction): ReadOnlyState {
        let blocks = prev.blocks;
        let collapsedBlocks = new Set(prev.collapsedBlocks);
        let displayMode = prev.displayMode; // 保留当前显示模式
        let changes: { from: number; to: number; insert: string }[] = [];

        // 处理折叠状态切换和显示模式切换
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
            } else if (effect.is(toggleDisplayMode)) {
                // 处理显示模式切换
                displayMode = effect.value.mode;

                // // 根据显示模式自动调整折叠状态
                // if (displayMode === DisplayMode.SOURCE) {
                //     // 切换到源码模式时，自动展开所有块以显示折叠效果
                //     collapsedBlocks.clear();
                // } else {
                //     // 切换到Markdown模式时，保持折叠状态
                //     // 这里可以选择是否自动折叠，根据需要调整
                // }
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
            decorations: createReadOnlyDecorations(blocks, collapsedBlocks, displayMode), // 传入当前显示模式
            collapsedBlocks,
            displayMode
        };
    },

    provide(field: StateField<ReadOnlyState>): Extension {
        return EditorView.decorations.from(field, state => state.decorations);
    }
});

// 修改装饰器创建函数，传入显示模式并根据模式决定显示内容
function createReadOnlyDecorations(blocks: ReadOnlyBlock[], collapsedBlocks: Set<number>, displayMode: DisplayMode): DecorationSet {
    const decorations: Array<{ from: number; to: number; value: Decoration; side?: number }> = [];

    for (let i = 0; i < blocks.length; i++) {
        const block = blocks[i];
        const collapsed = collapsedBlocks.has(i);

        if (displayMode === DisplayMode.SOURCE) {
            // 源码模式：支持折叠功能，与 CmReadOnlyCodePlugin.ts 类似
            if (collapsed) {
                // 折叠状态：
                // 1. 使用占位符widget显示折叠信息 (side: 0)
                const collapsedWidget = Decoration.widget({
                    widget: new ReadOnlyCollapsedWidget(block, i, displayMode),
                    side: 0
                });

                decorations.push({
                    from: block.from,
                    to: block.from,
                    value: collapsedWidget,
                    side: 0
                });

                // 2. 使用替换装饰器隐藏原始内容
                const hideContent = Decoration.replace({
                    inclusive: true
                });

                decorations.push({
                    from: block.from,
                    to: block.to,
                    value: hideContent
                });
            } else {
                // 展开状态：
                // 1. 添加头部widget (side: 0)
                const headerWidget = Decoration.widget({
                    widget: new ReadOnlyHeaderWidget(block, i, false, displayMode),
                    side: 0
                });

                decorations.push({
                    from: block.from,
                    to: block.from,
                    value: headerWidget,
                    side: 0
                });

                // 2. 使用mark装饰器为内容添加样式（类似 CmReadOnlyCodePlugin.ts）
                const contentStyle = Decoration.mark({
                    // 样式将通过CSS类应用
                });

                decorations.push({
                    from: block.from,
                    to: block.to,
                    value: contentStyle
                });

                // 3. 添加内容容器widget（在内容之后）(side: 1)
                const contentContainerWidget = Decoration.widget({
                    widget: new ReadOnlyContentContainerWidget(block, displayMode),
                    side: 1
                });

                decorations.push({
                    from: block.to,
                    to: block.to,
                    value: contentContainerWidget,
                    side: 1
                });
            }
        } else {
            // Markdown模式：根据折叠状态决定显示
            if (collapsed) {
                // 折叠状态
                // 1. 使用占位符widget显示折叠信息 (side: 0)
                const collapsedWidget = Decoration.widget({
                    widget: new ReadOnlyCollapsedWidget(block, i, displayMode),
                    side: 0
                });

                decorations.push({
                    from: block.from,
                    to: block.from,
                    value: collapsedWidget,
                    side: 0
                });

                // 2. 使用替换装饰器隐藏原始内容
                const hideContent = Decoration.replace({
                    inclusive: true
                });

                decorations.push({
                    from: block.from,
                    to: block.to,
                    value: hideContent
                });
            } else {
                // 展开状态：
                // 1. 添加头部widget (side: 0)
                const headerWidget = Decoration.widget({
                    widget: new ReadOnlyHeaderWidget(block, i, false, displayMode),
                    side: 0
                });

                decorations.push({
                    from: block.from,
                    to: block.from,
                    value: headerWidget,
                    side: 0
                });

                // 2. 使用替换装饰器隐藏原始内容
                const hideContent = Decoration.replace({
                    inclusive: true
                });

                decorations.push({
                    from: block.from,
                    to: block.to,
                    value: hideContent
                });

                // 3. 添加Markdown渲染内容widget（在内容之后）(side: 1)
                const contentContainerWidget = Decoration.widget({
                    widget: new ReadOnlyContentContainerWidget(block, displayMode),
                    side: 1
                });

                decorations.push({
                    from: block.to,
                    to: block.to,
                    value: contentContainerWidget,
                    side: 1
                });
            }
        }
    }

    // 按from位置和side排序
    decorations.sort((a, b) => {
        if (a.from !== b.from) {
            return a.from - b.from;
        }
        // side为0的在前，side为1的在后
        const sideA = a.side ?? 0;
        const sideB = b.side ?? 0;
        return sideA - sideB;
    });

    // 转换为DecorationSet需要的格式
    const decorationRanges = decorations.map(deco =>
        deco.value.range(deco.from, deco.to)
    );

    return Decoration.set(decorationRanges);
}


// 新增：源码显示Widget
// ==============================================
class SourceDisplayWidget extends WidgetType {
    constructor(
        public block: ReadOnlyBlock
    ) {
        super();
    }

    eq(other: SourceDisplayWidget): boolean {
        return this.block.from === other.block.from &&
            this.block.to === other.block.to;
    }

    toDOM(): HTMLElement {
        const div = document.createElement('div');
        div.className = 'cm-source-display';
        div.style.position = 'relative';
        div.style.padding = '12px';
        div.style.backgroundColor = '#f8f9fa';
        div.style.border = '1px solid #e9ecef';
        div.style.borderTop = 'none';
        div.style.borderRadius = '0 0 6px 6px';
        div.style.whiteSpace = 'pre-wrap';
        div.style.fontFamily = 'monospace';
        div.style.fontSize = '14px';
        div.style.lineHeight = '1.5';
        div.style.color = '#333';
        div.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';

        // 提取源码内容（保留原始格式）
        div.textContent = this.block.originalContent;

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
        tooltip.textContent = '源码模式 - 可复制';

        div.appendChild(tooltip);

        // 鼠标悬停显示提示
        div.addEventListener('mouseenter', () => {
            tooltip.style.opacity = '1';
        });

        div.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });

        return div;
    }

    ignoreEvent(event: Event): boolean {
        // 允许复制事件
        if (event instanceof ClipboardEvent && event.type === 'copy') {
            return false;
        }
        return true;
    }
}

// ==============================================
// 9. 事件过滤（阻止编辑）
// ==============================================
function isInReadOnlyBlock(state: EditorState, pos: number): boolean {
    const readOnly = state.field(readOnlyStateField);
    return readOnly.blocks.some(block => pos >= block.from && pos <= block.to);
}

let canEdit = false;

const readOnlyEventFilter = EditorView.domEventHandlers({
    click(event: MouseEvent, view: EditorView): boolean {

        const { state } = view;
        // console.log("click", event)
        const targetBlockIndex = findReadOnlyBlockIndexBySelection(state);
        if (targetBlockIndex !== -1) {
            // 点击在只读块内，阻止事件
            const readOnly = state.field(readOnlyStateField);
            const readOnlyBlock = readOnly.blocks[targetBlockIndex];


            // 获取只读块结束位置的下一行开头位置
            let nextLineStart = view.state.doc.lineAt(readOnlyBlock.to).to + 1;

            console.log("nextLineStart", nextLineStart, view.state.doc.length);

            canEdit = true;

            // 检查是否处于两个只读块之间
            let isInBetweenBlock = false;
            if( readOnly.blocks.length > targetBlockIndex + 1){
                const readOnlyBlock_next =  readOnly.blocks[targetBlockIndex + 1];
                if(readOnlyBlock_next.from<=nextLineStart && readOnlyBlock_next.to>=nextLineStart){
                    isInBetweenBlock = true;
                }
            }

            // 检查是否超出文档范围，如果超出则先添加新行
            if (nextLineStart > view.state.doc.length || isInBetweenBlock) {
                // 在文档末尾添加新行
                view.dispatch({
                    changes: {
                        from: readOnlyBlock.to,
                        insert: '\n'
                    }
                });
                // 更新下一行开始位置
                nextLineStart = view.state.doc.length;

                console.log("nextLineStart", nextLineStart)

                // 同时设置选区、滚动和聚焦到下一行开头
                view.dispatch({
                    selection: { anchor: nextLineStart },
                    scrollIntoView: true,
                    effects: EditorView.scrollIntoView(nextLineStart, {
                        y: "center"
                    })
                });
                view.focus();
            }

            canEdit = false;

        }
        return false;
    },

    mousedown(event: MouseEvent, view: EditorView): boolean {
        const target = event.target as HTMLElement;
        // 如果点击在只读装饰器上，但不是按钮，则阻止事件
        if ((target.closest('.cm-readonly-header') ||
                target.closest('.cm-readonly-content-container') ||
                target.closest('.cm-readonly-collapsed')) &&
            !target.closest('button')) {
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
            console.log("keydown", event)
            // 允许复制，但阻止其他编辑操作
            if (event.ctrlKey && event.key === 'c') {
                return false;
            }
            return true;
        }
        return false;
    },

    input(event: Event, view: EditorView): boolean {
        // console.log("input", event);
        if(event instanceof InputEvent){
            if(event?.inputType === 'insertLineBreak'){
                // console.log("input", view.state.selection);
            }
        }

        // const { state } = view;
        // console.log("input", event)
        // const targetBlockIndex = findReadOnlyBlockIndexBySelection(state);
        // if (targetBlockIndex !== -1) {
        //     // 点击在只读块内，阻止事件
        //     const readOnly = state.field(readOnlyStateField);
        //     const readOnlyBlock = readOnly.blocks[targetBlockIndex];
        //     // // 同时设置选区、滚动和聚焦
        //     // view.dispatch({
        //     //     selection: { anchor: readOnlyBlock.to },
        //     //     scrollIntoView: true,
        //     //     effects: EditorView.scrollIntoView(readOnlyBlock.to, {
        //     //         y: "center"
        //     //     })
        //     // });
        //
        //
        //     // 获取只读块结束位置的下一行开头位置
        //     let nextLineStart = view.state.doc.lineAt(readOnlyBlock.to).to + 1;
        //
        //     // 检查是否超出文档范围，如果超出则先添加新行
        //     if (nextLineStart > view.state.doc.length) {
        //         // 在文档末尾添加新行
        //         view.dispatch({
        //             changes: {
        //                 from: view.state.doc.length,
        //                 insert: '\n'
        //             }
        //         });
        //         // 更新下一行开始位置
        //         nextLineStart = view.state.doc.length;
        //     }
        //
        //     // 同时设置选区、滚动和聚焦到下一行开头
        //     view.dispatch({
        //         selection: { anchor: nextLineStart },
        //         scrollIntoView: true,
        //         effects: EditorView.scrollIntoView(nextLineStart, {
        //             y: "center"
        //         })
        //     });
        //     view.focus();
        //
        //
        //     return true;
        // }

        // 阻止输入
        return false;
    }

});

// ==============================================
// 10. 替换只读代码块的方法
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
// 11. 辅助方法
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

// ========== 新增：确认弹窗工具函数 ==========
/**
 * 确认是否删除只读代码块
 * @param blockIndex 只读块索引
 * @returns 是否确认删除
 */
async function confirmReadOnlyBlockDeletion(blockIndex: number): Promise<boolean> {
    // 可替换为自定义弹窗组件（如 React Modal），这里用原生 confirm 保持兼容性
    return window.confirm(`您正在尝试修改/删除第 ${blockIndex + 1} 个只读代码块的内容。是否确认删除整个只读代码块？`);
}

/**
 * 查找光标/选区所在的只读块索引
 * @param state 编辑器状态
 * @returns 所在只读块索引（-1 表示不在任何只读块内）
 */
function findReadOnlyBlockIndexBySelection(state: EditorState): number {
    const readOnly = state.field(readOnlyStateField);
    const { selection } = state;


    // 检查选区是否与任何只读块重叠
    for (let i = 0; i < readOnly.blocks.length; i++) {
        const block = readOnly.blocks[i];
        // 遍历所有选区范围
        for (const range of selection.ranges) {
            // 只要选区与只读块有重叠，就返回该块索引
            if (!(range.to < block.from || range.from > block.to)) {
                return i;
            }
        }
    }
    return -1;
}

// ==============================================
// 新增：编辑操作拦截插件（处理修改/删除只读块的情况）
// ==============================================
const readOnlyEditInterceptor = EditorState.transactionFilter.of(transaction => {
    // 忽略无文档更改的事务（如选区变化）
    if (!transaction.docChanged) return transaction;

    const state = transaction.startState;
    const readOnly = state.field(readOnlyStateField);
    if (readOnly.blocks.length === 0) return transaction;

    // 查找当前选区所在的只读块索引
    const targetBlockIndex = findReadOnlyBlockIndexBySelection(state);
    if (targetBlockIndex === -1) return transaction;

    // 检查事务的更改是否触及只读块
    let touchesReadOnlyBlock = false;
    transaction.changes.iterChanges((from, to, fromB, toB, inserted) => {
        // // inserted 是 Text 对象，包含插入的文本内容
        // const insertedText = inserted.toString();
        // console.log('插入的文本:', insertedText);


        // 遍历所有只读块，检查更改范围是否与只读块重叠
        for (const block of readOnly.blocks) {
            if (!(to < block.from || from > block.to)) {
                touchesReadOnlyBlock = true;
                break;
            }
        }
    });


    // 如果更改触及只读块，拦截并处理确认逻辑
    if (touchesReadOnlyBlock) {
        // // 异步显示确认弹窗（使用 setTimeout 避免阻塞事务处理）
        // setTimeout(async () => {
        //     const confirmed = await confirmReadOnlyBlockDeletion(targetBlockIndex);
        //     if (confirmed) {
        //         // // 确认后，触发删除Effect
        //         // const view = getEditorView();
        //         // if (view) {
        //         //     view.dispatch({
        //         //         effects: confirmDeleteBlockEffect.of({ index: targetBlockIndex })
        //         //     });
        //         // }
        //
        //         deleteReadOnlyBlock(targetBlockIndex);
        //     }
        // }, 0);

        // alert(`您正在尝试修改/删除第 ${targetBlockIndex + 1} 个只读代码块的内容。是否确认删除整个只读代码块？`)
        //
        //
        // 取消原始事务（阻止修改只读块内容）
        // return [];

        // 检查是否是删除整个块的操作
        const userEvent = transaction.annotation(Transaction.userEvent);
        if (userEvent === 'delete') {
            // 允许删除操作通过
            return transaction;
        }
    }


    // 获取用户事件类型
    const userEvent = transaction.annotation(Transaction.userEvent);
    console.log('用户事件:', userEvent); // 如 'input', 'delete', 'undo' 等
    if(userEvent?.indexOf('input') !== -1){
        transaction.changes.iterChanges((from, to, fromB, toB, inserted) => {
            const insertedText = inserted.toString();
            console.log('插入的文本:', insertedText);
            if (insertedText?.indexOf('\n') !== -1) {
                console.log('输入的是回车键');
                // 处理回车逻辑
                // 当检测到回车时，发出 Effect 在代码块末端插入换行符
                if (targetBlockIndex !== -1) {
                    const targetBlock = readOnly.blocks[targetBlockIndex];
                    // 发出 Effect 请求在只读块后插入换行符
                }

            }
        });
    }


    const block = readOnly.blocks[targetBlockIndex];

    const isInReadOnlyBlockStatusA: boolean = state.selection.ranges.some(range =>
        range.from > block.from && range.to < block.to
    );

    const isInReadOnlyBlockStatusB: boolean = state.selection.ranges.some(range =>
        range.from >= block.from && range.to <= block.to
    );

    if (touchesReadOnlyBlock) {
        console.log('canEdit', canEdit);
        if(canEdit){
            return transaction;
        }else {
            return [];
        }
    }

    // 特别是为了阻止回车操作修改代码块内容
    if(isInReadOnlyBlockStatusA){
        // console.log('state.selection.toJSON()', state.selection.toJSON());
        // console.log('isInReadOnlyBlockStatusA', isInReadOnlyBlockStatusA);
        return [];
    }

    // 特别是为了阻止删除操作修改代码块内容
    if(isInReadOnlyBlockStatusB){
        console.log('isInReadOnlyBlockStatusB', isInReadOnlyBlockStatusB);

        if (transaction.isUserEvent('delete')) {
            // 删除操作，检查是否删除了只读块
            console.log('isInReadOnlyBlock', targetBlockIndex);

            let isCanDeleteTemp = false;

            console.log('transaction', transaction);
            transaction.effects.forEach(effect => {
                if (effect.is(isCanDelete)) {
                    const {isCanDelete} = effect.value;
                    console.log('isCanDelete', isCanDelete);
                    isCanDeleteTemp = isCanDelete;
                }
            });

            console.log('isCanDeleteTemp', isCanDeleteTemp);
            if (!isCanDeleteTemp) {
                // 取消原始事务（阻止修改只读块内容）
                return [];
            }
        }
    }



    // 不触及只读块的更改，正常放行
    return transaction;
});

// ==============================================
// 12. 插件配置和导出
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
    // 是否显示折叠按钮
    sendNotification?: (message: string) => void;
}

export function CmMarkdownCodePlugin(options: CmReadOnlyCodeOptions = {}): Extension {
    const {
        showLockIcon = true,
        lockIcon = '🔒',
        showLabel = true,
        defaultCollapsed = false
    } = options;

    return [
        readOnlyStateField,
        readOnlyEventFilter,
        readOnlyEditInterceptor,
        // 保存view引用
        EditorView.updateListener.of(update => {
            setEditorView(update.view);
        }),
        EditorView.theme({
            // '.cm-readonly-header': {
            //     fontFamily: 'monospace',
            //     fontSize: '14px',
            //     lineHeight: '1.5'
            // },
            // '.cm-readonly-content-container': {
            //     fontFamily: 'monospace',
            //     fontSize: '14px',
            //     lineHeight: '1.5'
            // },
            // '.cm-readonly-collapsed': {
            //     fontFamily: 'monospace',
            //     fontSize: '14px',
            //     lineHeight: '1.5'
            // },


            '.cm-readonly-header': {
                fontFamily: 'monospace',
                fontSize: '14px',
                lineHeight: '1.5'
            },
            '.cm-readonly-content-container': {
                fontFamily: 'monospace',
                fontSize: '14px',
                lineHeight: '1.5',
                userSelect: 'text' // 确保可以选择和复制文本
            },
            '.cm-readonly-collapsed': {
                fontFamily: 'monospace',
                fontSize: '14px',
                lineHeight: '1.5'
            },
            // 增加源码模式下的文本样式
            '.cm-readonly-content-container .cm-content': {
                fontFamily: 'monospace',
                fontSize: '14px',
                lineHeight: '1.5'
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
// 13. 删除块的命令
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
// 14. 导出类型定义
// ==============================================
// export type { ReadOnlyBlock, ReadOnlyState };