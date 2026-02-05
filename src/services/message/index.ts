/**
 * 消息模块服务导出
 * @description 导出消息模块的类型定义和相关工具函数
 */

// 导出类型定义
export type {
  MessageSource,
  Receiver,
  MessageContent,
  MessageStatus,
  MessageMode,
  MessageItem,
  MessageContentTemplate,
  MessageTemplate,
  MessageQueryParams,
  TemplateQueryParams,
  ApiResponse,
  PageResponse,
} from "./typings.d";

/**
 * 消息状态常量
 */
export const MESSAGE_STATUS = {
  /** 待办 */
  TODO: "00" as const,
  /** 已办 */
  DONE: "01" as const,
  /** 待阅 */
  TOREAD: "02" as const,
  /** 已阅 */
  READ: "03" as const,
  /** 记录留痕 */
  RECORD: "04" as const,
};

/**
 * 消息状态文本映射
 */
export const MESSAGE_STATUS_TEXT: Record<string, string> = {
  "00": "待办",
  "01": "已办",
  "02": "待阅",
  "03": "已阅",
  "04": "记录留痕",
};

/**
 * 消息状态颜色映射
 */
export const MESSAGE_STATUS_COLOR: Record<string, string> = {
  "00": "orange",
  "01": "green",
  "02": "blue",
  "03": "default",
  "04": "purple",
};

/**
 * 消息模式常量
 */
export const MESSAGE_MODE = {
  /** 默认 */
  DEFAULT: "default" as const,
  /** 纯文本邮件 */
  TEXT_EMAIL: "utext-email" as const,
  /** HTML邮件 */
  HTML_EMAIL: "html-email" as const,
};

/**
 * 消息模式选项
 */
export const MESSAGE_MODE_OPTIONS = [
  { label: "默认", value: MESSAGE_MODE.DEFAULT },
  { label: "纯文本邮件", value: MESSAGE_MODE.TEXT_EMAIL },
  { label: "HTML邮件", value: MESSAGE_MODE.HTML_EMAIL },
];

/**
 * 消息状态选项
 */
export const MESSAGE_STATUS_OPTIONS = [
  { label: "待办", value: MESSAGE_STATUS.TODO },
  { label: "已办", value: MESSAGE_STATUS.DONE },
  { label: "待阅", value: MESSAGE_STATUS.TOREAD },
  { label: "已阅", value: MESSAGE_STATUS.READ },
  { label: "记录留痕", value: MESSAGE_STATUS.RECORD },
];

/**
 * 判断消息是否需要提醒（待办或待阅）
 */
export const isMessageNeedRemind = (status: string): boolean => {
  return status === MESSAGE_STATUS.TODO || status === MESSAGE_STATUS.TOREAD;
};

/**
 * 获取消息状态的下一状态
 * 待办 -> 已办
 * 待阅 -> 已阅
 */
export const getNextMessageStatus = (status: string): string => {
  if (status === MESSAGE_STATUS.TODO) return MESSAGE_STATUS.DONE;
  if (status === MESSAGE_STATUS.TOREAD) return MESSAGE_STATUS.READ;
  return status;
};
