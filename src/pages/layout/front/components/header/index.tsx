import { loginApi } from "@/api/methods/login";
import MyIcon from "@/components/MyIcon";
import Time from "@/components/Time";
import MessageNotification from "../message";
import { history, useModel } from "@umijs/max";
import { Avatar, Dropdown, Modal, message } from "antd";
import { Modal as MobileModal } from "antd-mobile";
import { useEffect, useState } from "react";

const header = () => {
  const { initialState, setInitialState } = useModel("@@initialState");
  const [currentUser, setCurrentUser] = useState<any>({});
  const isMobile = initialState?.isMobile || false;
  const themeItems = [
    {
      key: "light",
      label: <span>默认主题</span>,
      onClick: () => {
        setInitialState({
          ...initialState,
          settings: {
            ...initialState?.settings,
            navTheme: "light",
          },
        });
      },
    },
    {
      key: "dark",
      label: <span>暗黑主题</span>,
      onClick: () => {
        setInitialState({
          ...initialState,
          settings: {
            ...initialState?.settings,
            navTheme: "realDark",
          },
        });
      },
    },
  ];
  const avatarItems = [
    {
      key: "1",
      label: <span>个人中心</span>,
      onClick: () => setInitialState({ ...initialState, person: true }),
    },
    {
      key: "2",
      label: <span>进入后台</span>,
      onClick: () => {
        history.push("/sys/agent");
      },
    },
    {
      key: "3",
      label: <span>退出登录</span>,
      danger: true,
      onClick: () => {
        if (isMobile) {
          MobileModal.confirm({
            title: "警告",
            content: "确定是退出登录",
            onConfirm: async () => {
              const res: any = await loginApi.signOut();
              if (res.code === "200") {
                message.success({
                  content: "退出成功",
                });
                const { search, pathname } = window.location;
                const urlParams = new URL(window.location.href).searchParams;
                /** 此方法会跳转到 redirect 参数所在的位置 */
                const redirect = urlParams.get("redirect");
                const searchParams = new URLSearchParams({
                  redirect: pathname + search,
                });
                if (window.location.pathname !== "/login" && !redirect) {
                  localStorage.clear();
                  history.replace({
                    pathname: "/login",
                    search: searchParams.toString(),
                  });
                }
              }
            },
          });
        } else {
          Modal.confirm({
            title: "警告",
            centered: true,
            content: "确定是退出登录",
            onOk: async () => {
              const res: any = await loginApi.signOut();
              if (res.code === "200") {
                message.success({
                  content: "退出成功",
                });
                const { search, pathname } = window.location;
                const urlParams = new URL(window.location.href).searchParams;
                /** 此方法会跳转到 redirect 参数所在的位置 */
                const redirect = urlParams.get("redirect");
                const searchParams = new URLSearchParams({
                  redirect: pathname + search,
                });
                if (window.location.pathname !== "/login" && !redirect) {
                  localStorage.clear();
                  history.replace({
                    pathname: "/login",
                    search: searchParams.toString(),
                  });
                }
              }
            },
          });
        }
      },
    },
  ];
  const langItems = [
    {
      key: "zh-CN",
      label: <span>中文</span>,
      onClick: () => {
        setInitialState({
          ...initialState,
          FrontSettings: {
            ...initialState?.FrontSettings,
            lang: "zh-CN",
          },
        });
      },
    },
    {
      key: "en-US",
      label: <span>英文</span>,
      onClick: () => {
        setInitialState({
          ...initialState,
          FrontSettings: {
            ...initialState?.FrontSettings,
            lang: "en-US",
          },
        });
      },
    },
  ];
  useEffect(() => {
    setCurrentUser(initialState?.currentUser || {});
  }, [initialState?.currentUser]);
  return (
    <div className="px-2 flex justify-between items-center bg-stone-900 bg-opacity-30 z-[1001] backdrop-blur-md">
      <h1 className="text-sm text-white font-bold z-[1001]">星致科技</h1>
      <div className="flex gap-2 items-center justify-end">
        {/* 消息通知 */}
        <MessageNotification />
        {/* 语言 */}
        <Dropdown menu={{ items: langItems }} placement="bottom" arrow>
          <div className="w-6 h-6 flex items-center justify-center cursor-pointer">
            <MyIcon iconName="nova-yuyan" size={16} color="#fff" />
          </div>
        </Dropdown>
        {/* 设置 */}
        <div
          className="w-6 h-6 flex items-center justify-center cursor-pointer"
          onClick={() => {
            setInitialState({
              ...initialState,
              FrontSetting: true,
            });
          }}
        >
          <MyIcon iconName="nova-shezhi" size={16} color="#fff" />
        </div>
        <Dropdown menu={{ items: themeItems }} placement="bottom" arrow>
          <div className="w-6 h-6 flex items-center justify-center cursor-pointer">
            <MyIcon iconName="nova-anheimoshi" size={16} color="#fff" />
          </div>
        </Dropdown>
        {/* 日期 */}
        <div className="md:block hidden">
          <Time type="header" />
        </div>
        {/* 用户头像 */}
        <Dropdown menu={{ items: avatarItems }} trigger={["hover", "click"]}>
          <div className="bg-[rgb(39,39,39)] bg-opacity-80 py-1 px-2">
            <span className="text-white mr-1 text-xs">
              {currentUser?.hrupName ?? ""}
            </span>
            <Avatar
              style={{ color: "#f56a00", backgroundColor: "#fde3cf" }}
              size={20}
              src={currentUser?.hrupImg}
            />
          </div>
        </Dropdown>
      </div>
    </div>
  );
};
export default header;
