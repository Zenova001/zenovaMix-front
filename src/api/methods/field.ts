import { alovaInstance } from "@/api";

const fieldApi = {
  /**
   * 获取所有字段信息
   */
  getFieldInfo: (params?: any) => {
    return alovaInstance.Get(
      `http://rap2api.taobao.org/app/mock/325640/getField`,
      params
    );
  },
};
export default fieldApi;
