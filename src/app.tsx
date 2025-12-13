import { AvatarDropdown, AvatarName, Footer, SelectLang } from "@/components";
import { QuestionCircleOutlined } from "@ant-design/icons";
import type { Settings as LayoutSettings } from "@ant-design/pro-components";
import { SettingDrawer } from "@ant-design/pro-components";
import "@ant-design/v5-patch-for-react-19";
import type { RequestConfig, RunTimeLayoutConfig } from "@umijs/max";
import { history } from "@umijs/max";

import "animate.css";
import { ConfigProvider, FloatButton, message } from "antd";
import { unstableSetRender } from "antd-mobile";
import "antd-mobile/es/global/global.css";
import { useState } from "react";
import { autoFixContext } from "react-activation";
import { createRoot } from "react-dom/client";
import jsxDevRuntime from "react/jsx-dev-runtime";
import jsxRuntime from "react/jsx-runtime";
import defaultSettings from "../config/defaultSettings";
import Chat from "./components/Chat";
import MyIcon from "./components/MyIcon";

import versionApi from "./api/methods/versionApi";
import { errorConfig } from "./requestErrorConfig";
import { decryptPermissionInfo, decryptUserInfo } from "./utils/decrypt";
import localStorage from "./utils/localStorage";
autoFixContext(
  [jsxRuntime, "jsx", "jsxs", "jsxDev"],
  [jsxDevRuntime, "jsx", "jsxs", "jsxDev"]
);

const isDev = process.env.NODE_ENV === "development";
const loginPath = "/login";
unstableSetRender((node: any, container: any) => {
  container._reactRoot ||= createRoot(container);
  const root = container._reactRoot;
  root.render(node);
  return async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    root.unmount();
  };
});
/**
 * @see https://umijs.org/docs/api/runtime-config#getinitialstate
 * */
export async function getInitialState(): Promise<{
  settings?: Partial<LayoutSettings>;
  currentUser?: any;
  loading?: boolean;
  token?: string | null;
  userRBAC?: any;
  isMobile?: boolean; // 新增设备类型判断
  FrontSetting?: boolean;
  FrontSettings?: any;
  AI?: boolean;
  person?: boolean;
  fetchUserInfo?: () => Promise<any | undefined>;
}> {
  // 判断是否为移动设备
  let isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      typeof navigator !== "undefined" ? navigator.userAgent : ""
    );
  // 窗口宽度小于 768 也视为移动端
  if (typeof window !== "undefined" && window.innerWidth < 768) {
    isMobile = true;
  }

  const userInfo = decryptUserInfo(
    localStorage.getValue("token") ?? "",
    localStorage.getValue("userInfo") ?? ""
  );
  const userRBAC = decryptPermissionInfo(
    localStorage.getValue("token") ?? "",
    localStorage.getValue("userRBAC") ?? ""
  );
  function clearCache() {
    const cleanHref = `${window.location.origin}`;
    window.location.href = cleanHref;
  }
  const versionCheck = async () => {
    const res: any = await versionApi.getVersion();
    const version = res?.version ?? "";
    if (!version) return;
    if (window.APP_VERSION !== version) {
      console.log("发现新版本", window.APP_VERSION);
      message.warning("发现新版本，3秒后自动刷新页面");
      setTimeout(() => {
        clearCache();
        location.reload();
      }, 3000);
    }
  };
  // await testMethodAPI.test();
  // var vConsole = new window.VConsole();
  setInterval(async () => {
    if (process.env.NODE_ENV !== "production") return;
    await versionCheck();
  }, 30000);

  return {
    token: localStorage.getValue("token"),
    settings: defaultSettings as Partial<LayoutSettings>,
    isMobile,
    currentUser: userInfo,
    userRBAC,
    FrontSetting: false,
    AI: false,
    person: false,
    FrontSettings: {
      bgImg: [],
      lang: "zh-CN",
    },
  };
}

// ProLayout 支持的api https://procomponents.ant.design/components/layout
export const layout: RunTimeLayoutConfig = ({
  initialState,
  setInitialState,
}) => {
  const [copilotOpen, setCopilotOpen] = useState<boolean>(false);

  return {
    actionsRender: () => [<SelectLang key="SelectLang" />],
    avatarProps: {
      src: initialState?.currentUser?.avatarImgUrl,
      title: <AvatarName />,
      render: (_, avatarChildren) => {
        return <AvatarDropdown menu>{avatarChildren}</AvatarDropdown>;
      },
    },
    waterMarkProps: {
      content: "",
    },
    footerRender: () => <Footer />,
    onPageChange: () => {
      const { location } = history;
      // 如果没有登录，重定向到 login
      if (!initialState?.token && location.pathname !== loginPath) {
        history.push(loginPath);
      }
    },
    bgLayoutImgList: [
      {
        src: "https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/D2LWSqNny4sAAAAAAAAAAAAAFl94AQBr",
        left: 85,
        bottom: 100,
        height: "303px",
      },
      {
        src: "https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/C2TWRpJpiC0AAAAAAAAAAAAAFl94AQBr",
        bottom: -68,
        right: -45,
        height: "303px",
      },
      {
        src: "https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/F6vSTbj8KpYAAAAAAAAAAAAAFl94AQBr",
        bottom: 0,
        left: 0,
        width: "331px",
      },
    ],
    menuHeaderRender: undefined,
    // 自定义 403 页面
    // unAccessible: <div>unAccessible</div>,
    // 增加一个 loading 的状态
    childrenRender: (children) => {
      return (
        <>
          {!copilotOpen && (
            <FloatButton.Group
              trigger="hover"
              icon={<QuestionCircleOutlined />}
            >
              <FloatButton
                onClick={() => setCopilotOpen(!copilotOpen)}
                icon={<MyIcon iconName="nova-zenovakejigongsiaizhushoulogo" />}
              />
              <FloatButton.BackTop visibilityHeight={0} />
            </FloatButton.Group>
          )}
          <ConfigProvider>{children}</ConfigProvider>
          <SettingDrawer
            disableUrlParams
            enableDarkTheme
            settings={initialState?.settings}
            onSettingChange={(settings) => {
              setInitialState((preInitialState) => ({
                ...preInitialState,
                settings,
              }));
            }}
          />
          <Chat copilotOpen={copilotOpen} setCopilotOpen={setCopilotOpen} />
        </>
      );
    },

    ...initialState?.settings,
  };
};

/**
 * @name request 配置，可以配置错误处理
 * 它基于 axios 和 ahooks 的 useRequest 提供了一套统一的网络请求和错误处理方案。
 * @doc https://umijs.org/docs/max/request#配置
 */
export const request: RequestConfig = {
  ...errorConfig,
};
