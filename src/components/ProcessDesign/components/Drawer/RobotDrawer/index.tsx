import MyIcon from "@/components/MyIcon";
import { ProFormText } from "@ant-design/pro-components";
import { Drawer } from "antd";

const RobotDrawer = (props: any) => {
  const { store } = props;
  const { robotDrawer, robotConfig, setRobotConfig, setRobot } = store;
  return (
    <Drawer
      title="机器人节点配置"
      width={"600"}
      destroyOnHidden
      onClose={() => setRobot(false)}
      open={robotDrawer}
      extra={[
        <div
          onClick={() => setRobot(false)}
          className="cursor-pointer"
          key="cancel"
        >
          <MyIcon iconName="nova-guanbi" />
        </div>,
      ]}
      closable={false}
    >
      <ProFormText
        name="name"
        label="输入执行脚本"
        rules={[{ required: true, message: "请输入执行脚本" }]}
      />
    </Drawer>
  );
};
export default RobotDrawer;
