import { fileAlovaInstance } from "@/api";

/**
 * 消息模块 API 接口
 * @description 包含消息数据和消息模板的所有 API 方法
 */
const MessageApi = {
  // ==================== 消息模板相关接口 ====================

  /**
   * 获取消息模板分页列表
   * @param params 查询参数
   */
  getTemplatePageList: (params?: MessageModule.TemplateQueryParams) => {
    return fileAlovaInstance.Post(
      "/api/restful/message/template/getMessageTemplatePageInfoByFilterConditions",
      params
    );
  },

  /**
   * 获取消息模板详情
   * @param params 包含模板ID
   */
  getTemplateDetail: (params: { id: string }) => {
    return fileAlovaInstance.Get(
      `/api/restful/message/template/getMessageTemplateById?id=${params.id}`
    );
  },

  /**
   * 新增消息模板
   * @param params 模板数据
   */
  addTemplate: (params: MessageModule.MessageTemplate) => {
    return fileAlovaInstance.Post(
      "/api/restful/message/template/insertMessageTemplate",
      params
    );
  },

  /**
   * 更新消息模板
   * @param params 模板数据（包含ID）
   */
  updateTemplate: (params: MessageModule.MessageTemplate) => {
    return fileAlovaInstance.Put(
      "/api/restful/message/template/updateMessageTemplate",
      params
    );
  },

  /**
   * 删除消息模板
   * @param params 包含模板ID
   */
  deleteTemplate: (params: { id: string }) => {
    return fileAlovaInstance.Delete(
      `/api/restful/message/template/deleteMessageTemplateById?id=${params.id}`
    );
  },

  /**
   * 批量删除消息模板
   * @param params 包含模板ID列表
   */
  batchDeleteTemplate: (params: { ids: string[] }) => {
    return fileAlovaInstance.Delete(
      "/api/restful/message/template/batchDeleteMessageTemplate",
      params
    );
  },

  /**
   * 获取所有消息模板（不分页）
   */
  getAllTemplates: () => {
    return fileAlovaInstance.Get(
      "/api/restful/message/template/getAllMessageTemplates"
    );
  },

  // ==================== 消息数据相关接口 ====================

  /**
   * 获取消息数据分页列表
   * @param params 查询参数
   */
  getMessagePageList: (params?: MessageModule.MessageQueryParams) => {
    return fileAlovaInstance.Post(
      "/api/restful/message/data/getMessagePageInfoByFilterConditions",
      params
    );
  },

  /**
   * 获取消息列表（用于通知组件）
   * @param params 查询参数
   */
  getMessageList: (params?: {
    current?: number;
    pageSize?: number;
    statusList?: string[];
  }) => {
    return fileAlovaInstance.Post(
      "/api/restful/message/data/getMessageListByStatus",
      params
    );
  },

  /**
   * 获取消息详情
   * @param params 包含消息ID
   */
  getMessageDetail: (params: { id: string }) => {
    return fileAlovaInstance.Get(
      `/api/restful/message/data/getMessageById?id=${params.id}`
    );
  },

  /**
   * 新增消息数据
   * @param params 消息数据
   */
  addMessage: (params: MessageModule.MessageItem) => {
    return fileAlovaInstance.Post(
      "/api/restful/message/data/insertMessage",
      params
    );
  },

  /**
   * 更新消息数据
   * @param params 消息数据（包含ID）
   */
  updateMessage: (params: MessageModule.MessageItem) => {
    return fileAlovaInstance.Put(
      "/api/restful/message/data/updateMessage",
      params
    );
  },

  /**
   * 更新消息状态
   * @param params 包含消息ID和新状态
   */
  updateMessageStatus: (params: { id: string; status: string }) => {
    return fileAlovaInstance.Put(
      "/api/restful/message/data/updateMessageStatus",
      params
    );
  },

  /**
   * 删除消息数据
   * @param params 包含消息ID
   */
  deleteMessage: (params: { id: string }) => {
    return fileAlovaInstance.Delete(
      `/api/restful/message/data/deleteMessageById?id=${params.id}`
    );
  },

  /**
   * 批量删除消息数据
   * @param params 包含消息ID列表
   */
  batchDeleteMessage: (params: { ids: string[] }) => {
    return fileAlovaInstance.Delete(
      "/api/restful/message/data/batchDeleteMessage",
      params
    );
  },

  /**
   * 标记所有消息为已读
   */
  markAllAsRead: () => {
    return fileAlovaInstance.Put(
      "/api/restful/message/data/markAllAsRead"
    );
  },

  /**
   * 批量标记消息为已读
   * @param params 包含消息ID列表
   */
  batchMarkAsRead: (params: { ids: string[] }) => {
    return fileAlovaInstance.Put(
      "/api/restful/message/data/batchMarkAsRead",
      params
    );
  },

  /**
   * 获取未读消息数量
   */
  getUnreadCount: () => {
    return fileAlovaInstance.Get(
      "/api/restful/message/data/getUnreadCount"
    );
  },

  /**
   * 根据模板发送消息
   * @param params 包含模板ID和变量数据
   */
  sendMessageByTemplate: (params: {
    templateId: string;
    variables: Record<string, any>;
    receiverList?: MessageModule.Receiver[];
  }) => {
    return fileAlovaInstance.Post(
      "/api/restful/message/data/sendMessageByTemplate",
      params
    );
  },
};

export default MessageApi;
