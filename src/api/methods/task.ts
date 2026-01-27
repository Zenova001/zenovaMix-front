import { fileAlovaInstance } from "..";

const taskApi = {
  // 查询任务列表
  queryTaskList: (params: any) =>
    fileAlovaInstance.Post(
      "/api/restful/work/pjeJobInfo/getPjeJobInfoPageInfoByFilterConditions",
      params
    ),
  // 新增任务
  addTask: (params: any) =>
    fileAlovaInstance.Post(
      "/api/restful/work/pjeJobInfo/insertPjeJobInfo",
      params
    ),
  // 删除任务
  deleteTask: (params: any) =>
    fileAlovaInstance.Delete(
      "/api/restful/work/pjeJobInfo/deletePjeJobInfoById?id=" + params.id
    ),
};
export default taskApi;
