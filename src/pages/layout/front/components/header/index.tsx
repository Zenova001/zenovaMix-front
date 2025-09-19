import MyIcon from "@/components/MyIcon";
import Time from "@/components/Time";
import { Avatar, Dropdown } from "antd";
const header = () => {
  const items = [
    {
      key: "1",
      label: <span>个人中心</span>,
    },
    {
      key: "2",
      label: <span>退出登录</span>,
    },
  ];
  return (
    <div className="px-2 flex justify-between items-center bg-black bg-opacity-30">
      <h1 className="text-sm text-white font-bold">星致科技</h1>
      <div className="flex gap-2 items-center mr-4">
        {/* 设置 */}
        <div className="w-6 h-6 flex items-center justify-center cursor-pointer mr-4">
          <MyIcon iconName="nova-shezhi" size={16} color="#fff" />
        </div>
        {/* 日期 */}
        <div>
          <Time type="header" />
        </div>
        {/* 用户头像 */}
        <Dropdown menu={{ items }}>
          <div className="bg-[rgb(39,39,39)] bg-opacity-80 py-1 px-2">
            <span className="text-white mr-1 text-xs">用户</span>
            <Avatar
              style={{ color: "#f56a00", backgroundColor: "#fde3cf" }}
              size={20}
            >
              U
            </Avatar>
          </div>
        </Dropdown>
      </div>
    </div>
  );
};
export default header;
