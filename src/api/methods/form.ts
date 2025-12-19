import { testAlovaInstance } from "@/api";
const formApi = {
  /**
   * 新增表单视图
   */
  addForm: (params?: any) => {
    return testAlovaInstance.Post(
      "/api/restful/object/coFormView/insertCoFormView",
      params
    );
  },
};
export default formApi;
