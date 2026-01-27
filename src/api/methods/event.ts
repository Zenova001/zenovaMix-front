import { fileAlovaInstance } from "@/api";

const EventApi = {
  /**
   * 新增脚本事件
   */
  addEvent: (params?: any) => {
    return fileAlovaInstance.Post(
      `/api/restful/script/mixScriptChain/insertMixScriptChain`,
      params
    );
  },
  /**
   * 更新脚本事件
   */
  updateEvent: (params?: any) => {
    return fileAlovaInstance.Post(
      `/api/restful/script/mixScriptChain/updateMixScriptChain`,
      params
    );
  },
  /**
   * 获取脚本事件列表
   */
  getEventList: (params?: any) => {
    return fileAlovaInstance.Post(
      `/api/restful/script/mixScriptChain/getMixScriptChainPageInfoByFilterConditions?page=${params.pageNum}&size=${params.pageSize}`,
      {
        filterConditionList: params.filterConditionList,
      }
    );
  },
  /**
   * 删除脚本事件
   */
  deleteEvent: (params?: any) => {
    return fileAlovaInstance.Delete(
      `/api/restful/script/mixScriptChain/deleteMixScriptChainById?id=${params.id}`
    );
  },
};
export default EventApi;
