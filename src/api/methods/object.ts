import { testAlovaInstance } from "@/api";
const objectApi = {
  /**
   * 新增表单视图
   */
  addObject: (params?: any) => {
    return testAlovaInstance.Post(
      "/api/restful/object/coFormView/couCoFormViewDesigner",
      params
    );
  },
};
export default objectApi;
