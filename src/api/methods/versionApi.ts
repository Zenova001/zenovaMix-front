import { versionAlovaInstance } from "@/api";

const versionApi = {
  /**
   * 获取所有字段信息
   */
  getVersion: (params?: any) => {
    return versionAlovaInstance.Get(
      `/version.json?timestamp=${new Date().getTime()}`,
      params
    );
  },
};
export default versionApi;
