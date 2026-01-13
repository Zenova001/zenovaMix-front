import { fileAlovaInstance } from "@/api";
const listApi = {
  /**
   * 新增表单视图
   */
  addListView: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coListView/insertCoListView",
      params
    );
  },
};
export default listApi;
