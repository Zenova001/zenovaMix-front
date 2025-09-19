import { alovaInstance } from "@/api";

const loginApi = {
  /**
   * 获取应用信息
   */
  login: (params?: any) => {
    return alovaInstance.Post("/base/systemLogin", params);
  },
};
export { loginApi };
