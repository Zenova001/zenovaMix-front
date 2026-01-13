import { fileAlovaInstance } from "@/api";

const loginApi = {
  /**
   * 登录
   */
  login: (params?: any) => {
    return fileAlovaInstance.Post("/api/security/auth/login", params);
  },
  /**
   * 登出
   */
  signOut: (params?: any) => {
    return fileAlovaInstance.Post("/api/security/auth/logout", { params });
  },
};
export { loginApi };
