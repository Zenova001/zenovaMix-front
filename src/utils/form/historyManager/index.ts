import dayjs from "dayjs";
import _ from "lodash";

export class HistoryManager<T> {
  private handleStack: any = [];
  // 最大历史记录数（避免内存溢出）
  private maxStackDepth: number;

  // 当前指向的历史记录索引
  private index = 0;
  constructor(maxDepth = 50) {
    this.maxStackDepth = maxDepth;
    this.handleStack = [
      { type: "init", data: [], time: dayjs().format("YYYY-MM-DD HH:mm:ss") },
    ];
  }

  /**
   * 保存状态快照
   * @param state 当前状态（需深拷贝）
   */
  saveState(state: any | T[]): void {
    // 深拷贝状态（避免引用关联）
    const snapshot = this.deepClone(state);
    // 限制栈深度
    this.handleStack = [...this.handleStack, snapshot];

    this.index = this.handleStack.length - 1;
  }

  /**
   * 撤销操作
   * @param currentState 当前状态（用于存入恢复栈）
   * @returns 上一步状态（无历史则返回null）
   */
  undo(): T | null {
    if (this.index <= 0) return null;

    this.index--; // 索引减一
    // 取出最后一个历史状态
    const lastState = this.handleStack[this.index]?.data ?? [];

    return lastState;
  }

  /**
   * 恢复操作
   * @param currentState 当前状态（用于存入撤销栈）
   * @returns 下一步状态（无恢复记录则返回null）
   */
  redo(): T | null {
    if (this.index >= this.handleStack.length - 1) return null;
    this.index++; // 索引加一
    // 取出最后一个恢复状态
    const nextState = this.handleStack[this.index]?.data ?? [];

    return nextState;
  }

  /**
   * 清空所有历史记录
   */
  clear(): void {
    this.handleStack = [];
    this.index = 0; // 索引重置为0
  }

  /**
   * 判断是否可撤销
   */
  canUndo(): boolean {
    return this.index > 0;
  }

  /**
   * 判断是否可恢复
   */
  canRedo(): boolean {
    return this.index < this.handleStack.length - 1;
  }

  /**
   * 深拷贝工具（支持基本类型和对象数组）
   */
  private deepClone(data: T): T {
    if (typeof data !== "object" || data === null) {
      return data;
    }
    return _.cloneDeep(data);
  }
  /**
   * 获取当前状态
   */
  getCurrentState(): T | null {
    if (this.index < 0 || this.index >= this.handleStack.length) {
      return null;
    }
    return this.handleStack[this.index].data;
  }
  /**
   * 获取当前状态索引
   */
  getCurrentIndex(): number {
    return this.index;
  }
  /**
   * 获取历史记录数
   */
  getHistoryCount(): number {
    return this.handleStack.length;
  }
  /**
   * 设置当前状态索引
   */
  setCurrentIndex(index: number): void {
    if (index < 0 || index >= this.handleStack.length) {
      return;
    }
    this.index = index;
    // 选择历史记录后，更新当前状态
    return this.handleStack[index].data;
  }
  /**
   * 删除历史记录
   */
  removeCurrentHistory(index: number): void {
    if (index < 0 || index >= this.handleStack.length) {
      return;
    }

    this.handleStack.splice(index, 1);
  }

  /**
   * 获取历史记录
   */
  getHistory(): any[] {
    return this.handleStack;
  }
}
