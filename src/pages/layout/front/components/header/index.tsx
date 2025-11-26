import { loginApi } from "@/api/methods/login";
import MyIcon from "@/components/MyIcon";
import Time from "@/components/Time";
import { decryptUserInfo } from "@/utils/decrypt";
import localStorage from "@/utils/localStorage";
import { history, useModel } from "@umijs/max";
import { Avatar, Dropdown, Modal, message } from "antd";
import { Modal as MobileModal } from "antd-mobile";

const header = () => {
  const { initialState, setInitialState } = useModel("@@initialState");
  const isMobile = initialState?.isMobile || false;
  const userInfo = decryptUserInfo();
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
    },
    {
      key: "2",
      label: <span>进入后台</span>,
      onClick: () => {
        history.push("/sys/welcome");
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
                localStorage.cleanValue("token");
                localStorage.cleanValue("userRBAC");
                localStorage.cleanValue("userInfo");
                history.push("/login");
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
                localStorage.cleanValue("token");
                localStorage.cleanValue("userRBAC");
                localStorage.cleanValue("userInfo");
                history.push("/login");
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
  return (
    <div className="px-2 flex justify-between items-center bg-black bg-opacity-30">
      <h1 className="text-sm text-white font-bold">星致科技</h1>
      <div className="flex gap-2 items-center mr-4">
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
        <div>
          <Time type="header" />
        </div>
        {/* 用户头像 */}
        <Dropdown menu={{ items: avatarItems }}>
          <div className="bg-[rgb(39,39,39)] bg-opacity-80 py-1 px-2">
            <span className="text-white mr-1 text-xs">
              {userInfo?.userName ?? ""}
            </span>
            <Avatar
              style={{ color: "#f56a00", backgroundColor: "#fde3cf" }}
              size={20}
              src={userInfo?.avatarImgUrl ?? ""}
            />
          </div>
        </Dropdown>
      </div>
    </div>
  );
};
export default header;
