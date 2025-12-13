import { testAlovaInstance } from "../index";
export const testMethodAPI = {
  test: () => testAlovaInstance.Post("/api/starter/test/getContextFormulas"),
};
