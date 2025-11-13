import mitt, { Emitter, EventType } from "mitt";

/**
 * 基于 mitt 封装的事件管理器类
 * 提供事件注册、触发、移除等功能
 */
class EventBus<T extends Record<EventType, any> = Record<EventType, any>> {
  private emitter: Emitter<T>;

  constructor() {
    this.emitter = mitt<T>();
  }

  /**
   * 注册事件监听
   * @param type 事件类型
   * @param handler 事件处理函数
   */
  on<K extends keyof T>(type: K, handler: (payload: T[K]) => void): void {
    this.emitter.on(type as EventType, handler as any);
  }

  /**
   * 注册一次性事件监听（触发后自动移除）
   * @param type 事件类型
   * @param handler 事件处理函数
   */
  once<K extends keyof T>(type: K, handler: (payload: T[K]) => void): void {
    const wrapHandler = (payload: T[K]) => {
      handler(payload);
      this.off(type, wrapHandler);
    };
    this.on(type, wrapHandler);
  }

  /**
   * 触发事件
   * @param type 事件类型
   * @param payload 事件参数
   */
  emit<K extends keyof T>(type: K, payload: T[K]): void {
    this.emitter.emit(type as EventType, payload as any);
  }

  /**
   * 移除事件监听
   * @param type 事件类型（不传则移除所有事件监听）
   * @param handler 事件处理函数（不传则移除该类型下所有监听）
   */
  off<K extends keyof T>(type?: K, handler?: (payload: T[K]) => void): void {
    if (type === undefined) {
      this.emitter.all.clear();
      return;
    }
    this.emitter.off(type as EventType, handler as any);
  }

  /**
   * 清空所有事件监听
   */
  clear(): void {
    this.emitter.all.clear();
  }
}

export default EventBus;
