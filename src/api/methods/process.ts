import { fileAlovaInstance } from "..";

const ProcessApi = {
  /**
   * 新增流程模板
   */
  addProcessTemplate: (params: any) =>
    fileAlovaInstance.Post(
      "/api/restful/process/approvalProcessTemplate/insertApprovalProcessTemplate",
      params
    ),
  /**
   * 获取流程模板列表
   */
  getProcessTemplateList: (params: any) =>
    fileAlovaInstance.Post(
      "/api/restful/process/approvalProcessTemplate/getApprovalProcessTemplatePageInfoByFilterConditions",
      params
    ),
  /**
   * 删除流程模板
   */
  deleteProcessTemplate: (params: any) =>
    fileAlovaInstance.Delete(
      "/api/restful/process/approvalProcessTemplate/deleteApprovalProcessTemplateById?id=" +
        params.id
    ),
  /**
   * 获取流程实例列表
   */
  getProcessDataList: (params: any) =>
    fileAlovaInstance.Post(
      `/api/restful/process/approvalProcessInstance/getApprovalProcessInstancePageInfoByFilterConditions?page=${params?.current}&size=${params?.pageSize}`,
      { filterConditionList: params?.filterConditionList || [] }
    ),
};
export default ProcessApi;
