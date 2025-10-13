import { alovaInstance } from "@/api";

const loginApi = {
  /**
   * 登录
   */
  login: (params?: any) => {
    return alovaInstance.Post("/base/systemLogin", params);
  },
  /**
   * 登出
   */
  signOut: (params?: any) => {
    return alovaInstance.Get("/base/systemLogout", { params });
  },
};
export { loginApi };
