import { fileAlovaInstance } from "@/api";

const fieldApi = {
  /**
   * 获取所有字段信息
   */
  getFieldInfo: (params?: any) => {
    return fileAlovaInstance.Get(
      `http://rap2api.taobao.org/app/mock/325640/getField`,
      params
    );
  },
  /**
   * 新增字段
   */
  addField: (params?: any) => {
    return fileAlovaInstance.Post(
      `/api/restful/object/ctField/insertCtField`,
      params
    );
  },
};
export default fieldApi;
