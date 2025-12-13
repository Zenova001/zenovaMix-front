type ShortcutHandler = () => void;

export class ShortcutManager {
  private shortcuts: Map<string, ShortcutHandler> = new Map();
  private isListening = false;

  /**
   * 注册快捷键
   * @param key 快捷键标识（如 'ctrl+z'）
   * @param handler 触发回调
   */
  register(key: string, handler: ShortcutHandler): void {
    this.shortcuts.set(key.toLowerCase(), handler);
    this.startListening();
  }

  /**
   * 移除快捷键
   * @param key 快捷键标识
   */
  unregister(key: string): void {
    this.shortcuts.delete(key.toLowerCase());
    if (this.shortcuts.size === 0) {
      this.stopListening();
    }
  }

  /**
   * 开始监听键盘事件
   */
  private startListening(): void {
    if (this.isListening) return;
    window.addEventListener("keydown", this.handleKeyDown);
    this.isListening = true;
  }

  /**
   * 停止监听键盘事件
   */
  private stopListening(): void {
    window.removeEventListener("keydown", this.handleKeyDown);
    this.isListening = false;
  }

  /**
   * 键盘事件处理
   */
  private handleKeyDown = (e: KeyboardEvent): void => {
    // 构建快捷键字符串（如 'ctrl+shift+z'）
    const parts: string[] = [];
    if (e.ctrlKey || e.metaKey) parts.push("ctrl");
    if (e.shiftKey) parts.push("shift");
    if (e.altKey) parts.push("alt");
    parts.push(e.key?.toLowerCase());

    const shortcutKey = parts.join("+");
    const handler = this.shortcuts.get(shortcutKey);
    if (handler) {
      e.preventDefault(); // 阻止浏览器默认行为
      handler();
    }
  };

  /**
   * 销毁实例（清理事件监听）
   */
  destroy(): void {
    this.stopListening();
    this.shortcuts.clear();
  }
}
