/**
 * 表单事件工具模块
 * @description 导出所有事件相关的工具函数和 Hooks
 */

export {
  executeFieldTriggerEvent,
  executeFieldValidateEvent,
  executeTriggerEvents,
  executeValidateEvents,
} from "./eventExecutor";

export type {
  FieldTriggerEvent,
  FieldValidateEvent,
  EventContext,
} from "./eventExecutor";

export { useFieldEvents } from "./useFieldEvents";

export { default as eventExecutor } from "./eventExecutor";
