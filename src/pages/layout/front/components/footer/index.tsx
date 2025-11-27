import MyIcon from "@/components/MyIcon";
import { Divider, Tooltip } from "antd";

const Footer = () => {
  return (
    <div className="container mx-auto flex justify-center p-2 rounded-lg">
      <div
        style={{ backdropFilter: "saturate(180%) blur(20px)" }}
        className="h-full bg-opacity-20 px-4 py-1 bg-[#fff3] rounded-2xl  border border-[#ffffff31] shadow-sm"
      >
        <div className="flex justify-between gap-3 items-center">
          <Tooltip
            title="OA"
            arrow={false}
            color={"rgba(0,0,0,.4)"}
            mouseEnterDelay={0.2}
            mouseLeaveDelay={0}
          >
            <div className="hover:scale-150 hover:mx-1 hover:-translate-y-3 transition-all duration-200 relative cursor-pointer text-center">
              <MyIcon iconName="nova-OA" size={30} />
            </div>
          </Tooltip>
          <Tooltip
            title="OA"
            arrow={false}
            color={"rgba(0,0,0,.4)"}
            mouseEnterDelay={0.2}
            mouseLeaveDelay={0}
          >
            <div className="hover:scale-150 hover:mx-1 hover:-translate-y-3 transition-all duration-200 relative cursor-pointer text-center">
              <MyIcon iconName="nova-OA" size={30} />
            </div>
          </Tooltip>
          <Divider type="vertical" className="bg-[#edededa1] " />
          <Tooltip
            title="系统设置"
            arrow={false}
            color={"rgba(0,0,0,.4)"}
            mouseEnterDelay={0.2}
            mouseLeaveDelay={0}
          >
            <div className="hover:scale-150 hover:mx-1 hover:-translate-y-3 transition-all duration-200 relative cursor-pointer text-center">
              <img
                src={require("@/assets/img/system.png")}
                alt=""
                className="w-10"
              />
            </div>
          </Tooltip>
          <Tooltip
            title="壁纸管理"
            arrow={false}
            color={"rgba(0,0,0,.4)"}
            mouseEnterDelay={0.2}
            mouseLeaveDelay={0}
          >
            <div className="hover:scale-150 hover:mx-1 hover:-translate-y-3 transition-all duration-200 relative cursor-pointer text-center">
              <img
                src={require("@/assets/img/photos.png")}
                alt=""
                className="w-10"
              />
            </div>
          </Tooltip>
          <Tooltip
            title="AI"
            arrow={false}
            color={"rgba(0,0,0,.4)"}
            mouseEnterDelay={0.2}
            mouseLeaveDelay={0}
          >
            <div className="hover:scale-150 hover:mx-1 rounded-md overflow-hidden hover:-translate-y-3 transition-all duration-200 relative cursor-pointer text-center">
              <img
                src={require("@/assets/img/ai.gif")}
                alt=""
                className="w-8"
              />
            </div>
          </Tooltip>
        </div>
      </div>
    </div>
  );
};
export default Footer;
