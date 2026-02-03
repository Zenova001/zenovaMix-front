import { fileAlovaInstance } from "@/api";

const numberApi = {
  /**
   * 获取所有的编号规则（分页）
   */
  getAllNumberRules: (params?: any) => {
    return fileAlovaInstance.Post(
      `/api/restful/system/serialNumberRule/getSerialNumberRulePageInfoByFilterConditions?page=${params.current}&size=${params.pageSize}`,
      {
        filterConditions: params.filterConditions,
      }
    );
  },
  /**
   * 根据ID获取编号规则详情
   */
  getNumberRuleDetailById: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/system/serialNumberRule/selectSerialNumberRuleById",
      { params }
    );
  },
  /**
   * 新增编号规则
   */
  addNumberRule: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/system/serialNumberRule/insertSerialNumberRule",
      params
    );
  },
};
export default numberApi;
