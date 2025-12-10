import localStorage from "@/utils/localStorage";
import { createAlova } from "alova";
import GlobalFetch from "alova/fetch";
import ReactHook from "alova/react";
import { message } from "antd";

const HEADER = {
  "Content-Type": "application/json;charset=UTF-8",
  Authorization: "Bearer " + localStorage.getValue("token"),
};

export const alovaInstance = createAlova({
  baseURL: "/api",
  requestAdapter: GlobalFetch(),
  statesHook: ReactHook,
  timeout: 6000,
  beforeRequest(request) {
    request.config.headers = {
      ...request.config.headers,
      ...HEADER,
    };
  },
  responded: {
    onSuccess: async (response: any) => {
      const data = await response.json();
      return Promise.resolve(data);
    },
    onError: () => {
      message.error("网络错误");
    },
  },
});
export const xyAlovaInstance = createAlova({
  baseURL: "/by",
  requestAdapter: GlobalFetch(),
  statesHook: ReactHook,
  beforeRequest() {},
  responded: {
    onSuccess: async (response: any) => {
      const data = await response.json();
      return Promise.resolve(data);
    },
    onError: () => {
      message.error("网络错误");
    },
  },
});
export const versionAlovaInstance = createAlova({
  baseURL: "/",
  requestAdapter: GlobalFetch(),
  statesHook: ReactHook,
  beforeRequest() {},
  responded: {
    onSuccess: async (response: any) => {
      const data = await response.json();
      return Promise.resolve(data);
    },
    onError: () => {
      message.error("网络错误");
    },
  },
});
