import { EditorState, Transaction, Extension, StateField, StateEffect, Text, Range } from '@codemirror/state';
import { EditorView, Decoration, DecorationSet } from '@codemirror/view';
import {notification} from "antd";

// 1. 类型定义和状态管理
interface LockState {
    lockString: string;
    lockPosition: number; // -1 表示未找到锁定字符串
    lockStringStart: number; // 锁定字符串的起始位置
    decorations: DecorationSet;
}

// 2. 创建状态effect
const setLockStringEffect = StateEffect.define<{ lockString: string }>();

// 3. 查找锁定字符串的位置（第一个匹配项）
// 注意：这里使用indexOf查找第一个匹配项，而不是lastIndexOf
function findLockStringPosition(doc: Text, lockString: string): { start: number; end: number } {
    if (!lockString) return { start: -1, end: -1 };

    const content = doc.toString();
    const start = content.indexOf(lockString); // 使用indexOf查找第一个匹配项
    const end = start !== -1 ? start + lockString.length : -1;
    return { start, end };
}

// 4. 创建状态字段
const lockStateField = StateField.define<LockState>({
    create(state) {
        // 默认空字符串，不启用锁定
        const lockString = '';
        const { start, end } = findLockStringPosition(state.doc, lockString);

        return {
            lockString,
            lockPosition: end,
            lockStringStart: start,
            decorations: Decoration.none
        };
    },

    update(state, transaction) {
        let lockString = state.lockString;

        // 处理设置锁定字符串的effect
        for (const effect of transaction.effects) {
            if (effect.is(setLockStringEffect)) {
                lockString = effect.value.lockString;
            }
        }

        // 查找锁定字符串位置（第一个匹配项）
        const { start: lockStringStart, end: lockPosition } = findLockStringPosition(transaction.newDoc, lockString);

        // 创建装饰器，标记锁定区域和锁定字符串本身
        let decorations = Decoration.none;

        if (lockStringStart !== -1 && lockPosition !== -1) {
            const lockStringDecoration = Decoration.mark({
                attributes: {
                    class: 'cm-lock-string',
                    // style: 'background-color: rgba(255, 215, 0, 0.5); border-bottom: 2px solid #ffd700; font-weight: bold;'
                }
            });

            const lockRegionDecoration = Decoration.mark({
                attributes: {
                    class: 'cm-locked-region',
                    // style: 'background-color: rgba(240, 240, 240, 0.5);'
                }
            });

            const decorationRanges: Array<Range<Decoration>> = [];

            // 修复：先添加锁定区域装饰器（from: 0），再添加锁定字符串装饰器（from: lockStringStart）
            // 确保装饰器按from位置升序排列

            // 添加锁定区域的装饰器（从文档开始到锁定字符串开始）
            if (lockStringStart > 0) {
                decorationRanges.push(lockRegionDecoration.range(0, lockStringStart));
            }

            // 添加锁定字符串的装饰器
            decorationRanges.push(lockStringDecoration.range(lockStringStart, lockPosition));

            // 创建装饰器集合
            decorations = Decoration.set(decorationRanges);
        }

        return {
            lockString,
            lockPosition,
            lockStringStart,
            decorations
        };
    },

    provide(field) {
        return [
            EditorView.decorations.from(field, state => state.decorations),
            EditorView.theme({
                '.cm-lock-string': {
                    // backgroundColor: 'rgba(255, 215, 0, 0.5)',
                    borderBottom: '2px solid #ffd700',
                    fontWeight: 'bold'
                },
                '.cm-locked-region': {
                    // backgroundColor: 'rgba(240, 240, 240, 0.5)',
                    cursor: 'not-allowed'
                }
            })
        ];
    }
});

// 5. 创建事务过滤器，拦截对锁定区域和锁定字符串的修改
const lockEditInterceptor = EditorState.transactionFilter.of(transaction => {
    // 忽略无文档更改的事务
    if (!transaction.docChanged) return transaction;

    const state = transaction.startState;
    const lockState = state.field(lockStateField);

    // 如果没有锁定字符串或未找到锁定字符串，不拦截
    if (!lockState.lockString || lockState.lockStringStart === -1 || lockState.lockPosition === -1) {
        return transaction;
    }

    // 检查事务是否修改了锁定区域或锁定字符串本身
    let modifiesLockedContent = false;
    transaction.changes.iterChanges((from, to, _, __, inserted) => {
        // 检查是否修改了锁定字符串本身
        if (from < lockState.lockPosition && to > lockState.lockStringStart) {
            modifiesLockedContent = true;
        }

        // 检查是否在锁定区域（锁定字符串之前）进行了修改
        if (to <= lockState.lockStringStart) {
            modifiesLockedContent = true;
        }

        // // 检查是否在锁定区域（锁定字符串之前）进行了修改
        // // 对于插入操作（from === to），只有当位置在锁定字符串之前才拦截
        // // 对于修改操作（from !== to），如果修改范围包含锁定字符串之前的内容则拦截
        // if ((from !== to && from < lockState.lockStringStart && to > lockState.lockStringStart) ||
        //     (from === to && from < lockState.lockStringStart)) {
        //     modifiesLockedContent = true;
        // }

        // 检查插入的文本是否包含锁定字符串（防止通过插入锁定字符串来绕过限制）
        if (inserted.toString().includes(lockState.lockString) && to !== lockState.lockPosition) {
            modifiesLockedContent = true;
        }
    });

    // 如果修改了锁定内容，拦截事务
    if (modifiesLockedContent) {
        // alert('无法修改锁定区域或锁定字符串！');
        notification.warning({
            message: '操作受限',
            description: '无法修改锁定区域或锁定字符串及以上区域！',
            placement: 'topRight',
            duration: 3
        });
        return [];
    }

    return transaction;
});

// 6. 插件配置和导出
export interface LockBeforeStringOptions {
    // 初始锁定字符串
    lockString?: string;
}

// 7. 插件主函数
export function LockBeforeStringPlugin(options: LockBeforeStringOptions = {}): Extension {
    const { lockString = '' } = options;

    // 创建初始化扩展
    const initExtension = EditorState.transactionFilter.of(tr => {
        // 只在编辑器初始化时执行一次
        if (tr.startState.field(lockStateField).lockString === '' && lockString) {
            return [
                tr,
                { effects: setLockStringEffect.of({ lockString }) }
            ];
        }
        return tr;
    });

    return [
        lockStateField,
        lockEditInterceptor,
        initExtension
    ];
}

// 8. 命令式API，用于动态设置锁定字符串
export function setLockStringInEditorBefore(view: EditorView, lockString: string): void {
    view.dispatch({
        effects: setLockStringEffect.of({ lockString })
    });
}