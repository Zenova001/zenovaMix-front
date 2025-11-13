import EventBus from "@/utils/event"; // 复用之前的事件总线类

export interface ComponentEventBus {
  change: { name: string; value: string }; // 输入变化事件
  focus: { name: string; value: string }; // 聚焦事件
  blur: { name: string; value: string }; // 失焦事件
  click: { name: string; value: string }; // 点击事件
  submit: { name: string; value: string }; // 提交事件
  dbClick: { name: string; value: string }; // 双击事件
  [key: string]: any; // 支持自定义事件
}

// 创建专门用于 ProFormText 的事件总线实例
export const componentEventBus = new EventBus<ComponentEventBus>();
