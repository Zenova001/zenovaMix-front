import localStorage from "@/utils/localStorage";
import { axiosRequestAdapter } from "@alova/adapter-axios";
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
  beforeRequest(request) {},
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
export const testAlovaInstance = createAlova({
  baseURL: "/test",
  requestAdapter: GlobalFetch(),
  statesHook: ReactHook,
  beforeRequest(request) {
    request.config.headers = {
      ...request.config.headers,
      "Content-Type": "application/json;charset=UTF-8",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJLbmlnaHQiLCJ1c2VybmFtZSI6IktuaWdodCIsInBhc3N3b3JkIjoie2JjcnlwdH0kMmEkMTAkczg2WFR0WU9MbHNFVnl3ZC52dlVDLmxqUWJ6bDczQ3Q4VHFxOWhVcGIvdkl0WkRvUWx4TFMiLCJ0ZW5hbnRJZCI6MTIzNDU2NzgsImlhdCI6MTc2NjU2NjE5NiwiZXhwIjoxNzY2NjUyNTk2fQ.lE26xnMg_Kt-UzMxnpzHNa9veaixSbcntrIWwaCiByU",
      tenantId: 12345678,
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
export const fileAlovaInstance = createAlova({
  baseURL: "/file",
  requestAdapter: GlobalFetch(),
  statesHook: ReactHook,
  beforeRequest(request) {
    request.config.headers = {
      ...request.config.headers,
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJLbmlnaHQiLCJ1c2VybmFtZSI6IktuaWdodCIsInBhc3N3b3JkIjoie2JjcnlwdH0kMmEkMTAkczg2WFR0WU9MbHNFVnl3ZC52dlVDLmxqUWJ6bDczQ3Q4VHFxOWhVcGIvdkl0WkRvUWx4TFMiLCJ0ZW5hbnRJZCI6MTIzNDU2NzgsImlhdCI6MTc2NzE3MTg4MSwiZXhwIjoxNzY3MjU4MjgxfQ.fOXr1PuhbXDMl-cPLYbDezzcla3StqFHhkD-4ewQ9DY",
      tenantId: 12345678,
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
export const imgAlovaInstance = createAlova({
  baseURL: "/img",
  requestAdapter: axiosRequestAdapter(),
  statesHook: ReactHook,
  beforeRequest(request) {
    request.config.headers = {
      ...request.config.headers,
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJLbmlnaHQiLCJ1c2VybmFtZSI6IktuaWdodCIsInBhc3N3b3JkIjoie2JjcnlwdH0kMmEkMTAkczg2WFR0WU9MbHNFVnl3ZC52dlVDLmxqUWJ6bDczQ3Q4VHFxOWhVcGIvdkl0WkRvUWx4TFMiLCJ0ZW5hbnRJZCI6MTIzNDU2NzgsImlhdCI6MTc2NjU2NjE5NiwiZXhwIjoxNzY2NjUyNTk2fQ.lE26xnMg_Kt-UzMxnpzHNa9veaixSbcntrIWwaCiByU",
      tenantId: 12345678,
    };
  },
  responded: {
    // onSuccess: (response: any) => {
    //   return response;
    // },
    onError: () => {
      message.error("网络错误");
    },
  },
});
