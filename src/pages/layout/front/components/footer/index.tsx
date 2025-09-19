import MyIcon from "@/components/MyIcon";
import { Tooltip } from "antd";

const Footer = () => {
  return (
    <div className="container mx-auto flex justify-center h-16 p-2 rounded-lg">
      <div
        style={{ backdropFilter: "saturate(180%) blur(20px)" }}
        className="h-full bg-opacity-20 p-2 bg-[#fff3] rounded-xl  border border-[#ffffff31] shadow-sm"
      >
        <div className="flex justify-between gap-3 items-center">
          <Tooltip
            title="OA"
            arrow={false}
            color={"rgba(0,0,0,.4)"}
            mouseEnterDelay={0.16}
          >
            <div className="hover:scale-150 hover:mx-1 hover:-translate-y-3 transition-all duration-200 relative cursor-pointer text-center">
              <MyIcon iconName="nova-OA" size={30} />
            </div>
          </Tooltip>
          <Tooltip
            title="OA"
            arrow={false}
            color={"rgba(0,0,0,.4)"}
            mouseEnterDelay={0.16}
          >
            <div className="hover:scale-150 hover:mx-1 hover:-translate-y-3 transition-all duration-200 relative cursor-pointer text-center">
              <MyIcon iconName="nova-OA" size={30} />
            </div>
          </Tooltip>
        </div>
      </div>
    </div>
  );
};
export default Footer;
