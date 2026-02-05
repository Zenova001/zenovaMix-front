/**
 * 系统消息模块类型定义
 * @description 包含消息数据和消息模板的 TypeScript 接口定义
 */

declare namespace MessageModule {
  /**
   * 消息源信息
   * @description 记录消息的来源信息
   */
  interface MessageSource {
    /** 来源ID */
    sourceId?: string;
    /** 来源类型 */
    sourceType?: string;
    /** 来源名称 */
    sourceName?: string;
    /** 来源模块 */
    sourceModule?: string;
    /** 来源链接 */
    sourceUrl?: string;
    /** 扩展信息 */
    extra?: Record<string, any>;
  }

  /**
   * 接收者信息
   * @description 消息接收者的详细信息
   */
  interface Receiver {
    /** 接收者ID */
    receiverId?: string;
    /** 接收者名称 */
    receiverName?: string;
    /** 接收者类型（用户/角色/部门等） */
    receiverType?: 'user' | 'role' | 'department' | 'group';
    /** 接收者邮箱 */
    email?: string;
    /** 接收者手机号 */
    phone?: string;
    /** 扩展信息 */
    extra?: Record<string, any>;
  }

  /**
   * 消息内容
   * @description 消息的具体内容，支持待办/待阅等类型
   */
  interface MessageContent {
    /** 内容类型 */
    contentType?: 'todo' | 'toread' | 'notice' | 'alert';
    /** 文本内容 */
    text?: string;
    /** HTML内容 */
    html?: string;
    /** 链接地址 */
    linkUrl?: string;
    /** 链接文本 */
    linkText?: string;
    /** 附件列表 */
    attachments?: Array<{
      fileName: string;
      fileUrl: string;
      fileSize?: number;
    }>;
    /** 扩展数据 */
    extra?: Record<string, any>;
  }

  /**
   * 消息状态枚举
   * @description 00:待办, 01:已办, 02:待阅, 03:已阅, 04:记录留痕
   */
  type MessageStatus = '00' | '01' | '02' | '03' | '04';

  /**
   * 消息模式枚举
   * @description default:默认, utext-email:纯文本邮件, html-email:HTML邮件
   */
  type MessageMode = 'default' | 'utext-email' | 'html-email';

  /**
   * 消息数据接口
   * @description 系统消息的完整数据结构
   */
  interface MessageItem {
    /** 消息ID */
    id?: string;
    /** 消息源列表 */
    messageSources: MessageSource[];
    /** 接收者信息 */
    receiver: Receiver;
    /** 消息主题 */
    messageSubject: string;
    /** 消息标签列表 */
    messageTags: string[];
    /** 消息模式列表 */
    messageMode: MessageMode[];
    /** 消息内容 */
    messageContent: MessageContent;
    /** 消息状态 */
    status: MessageStatus;
    /** 创建时间 */
    createTime?: string;
    /** 更新时间 */
    updateTime?: string;
    /** 阅读时间 */
    readTime?: string;
    /** 处理时间 */
    processTime?: string;
  }

  /**
   * 消息内容模板
   * @description 用于生成消息内容的模板配置
   */
  interface MessageContentTemplate {
    /** 内容类型 */
    contentType?: 'todo' | 'toread' | 'notice' | 'alert';
    /** 文本模板 */
    textTemplate?: string;
    /** HTML模板 */
    htmlTemplate?: string;
    /** 链接模板 */
    linkTemplate?: string;
    /** 变量配置 */
    variables?: Array<{
      name: string;
      type: string;
      defaultValue?: string;
    }>;
  }

  /**
   * 消息模板接口
   * @description 消息模板的完整数据结构
   */
  interface MessageTemplate {
    /** 模板ID */
    id?: string;
    /** 消息模板名称 */
    messageTemplateName: string;
    /** 消息标签列表 */
    messageTags: string[];
    /** 接收者列表 */
    receiverList: Receiver[];
    /** 消息模式列表 */
    messageMode: MessageMode[];
    /** 消息内容模板 */
    messageContentTemplate: MessageContentTemplate;
    /** 消息主题生成规则(模板) */
    messageSubjectTemplate: string;
    /** 模板状态 */
    status: MessageStatus;
    /** 创建时间 */
    createTime?: string;
    /** 更新时间 */
    updateTime?: string;
    /** 创建人 */
    createBy?: string;
    /** 更新人 */
    updateBy?: string;
    /** 是否启用 */
    enabled?: boolean;
    /** 描述 */
    description?: string;
  }

  /**
   * 消息列表查询参数
   */
  interface MessageQueryParams {
    /** 当前页码 */
    current?: number;
    /** 每页条数 */
    pageSize?: number;
    /** 消息状态 */
    status?: MessageStatus;
    /** 消息标签 */
    messageTags?: string[];
    /** 关键词搜索 */
    keyword?: string;
    /** 开始时间 */
    startTime?: string;
    /** 结束时间 */
    endTime?: string;
  }

  /**
   * 消息模板列表查询参数
   */
  interface TemplateQueryParams {
    /** 当前页码 */
    current?: number;
    /** 每页条数 */
    pageSize?: number;
    /** 模板名称 */
    messageTemplateName?: string;
    /** 消息标签 */
    messageTags?: string[];
    /** 模板状态 */
    status?: MessageStatus;
  }

  /**
   * API 响应结构
   */
  interface ApiResponse<T> {
    /** 响应码 */
    code: string | number;
    /** 响应消息 */
    message: string;
    /** 响应数据 */
    data: T;
  }

  /**
   * 分页响应结构
   */
  interface PageResponse<T> {
    /** 数据列表 */
    list: T[];
    /** 总条数 */
    total: number;
    /** 当前页码 */
    current: number;
    /** 每页条数 */
    pageSize: number;
  }
}

export = MessageModule;
export as namespace MessageModule;
