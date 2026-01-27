import { fileAlovaInstance } from "..";

const workflowApi = {
  // 查询工作流列表
  queryWorkflowList: (params: any) =>
    fileAlovaInstance.Post(
      "/api/restful/work/pjeWorkflowInfo/getPjeWorkflowInfoPageInfoByFilterConditions",
      params
    ),
  // 新增工作流
  addWorkflow: (params: any) =>
    fileAlovaInstance.Post(
      "/api/restful/work/pjeWorkflowInfo/insertPjeWorkflowInfo",
      params
    ),
  // 删除工作流
  deleteWorkflow: (params: any) =>
    fileAlovaInstance.Delete(
      "/api/restful/work/pjeWorkflowInfo/deletePjeWorkflowInfoById?id=" +
        params.id
    ),
};

export default workflowApi;
