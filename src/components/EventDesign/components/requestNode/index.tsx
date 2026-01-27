import MyIcon from "@/components/MyIcon";
import { Position } from "@xyflow/react";
import { Card } from "antd";
import CustomHandle from "../handle";

const RequestNode = (props: { id: string; data: any; selected: boolean }) => {
  return (
    <Card
      title={
        <div className="flex items-center gap-2">
          <MyIcon iconName="nova-qingqiu" size={20} />
          <span>request</span>
        </div>
      }
      variant="borderless"
      style={{
        width: 300,
        boxShadow: props.selected
          ? "1px 2px 20px rgba(50, 225, 50, 1)"
          : "none",
      }}
    >
      <p>
        {props.data?.codeName === "" ? "请求事件节点" : props.data?.codeName}
      </p>
      <p className="text-gray-400">
        {props.data?.description === ""
          ? "通过左侧连接请求事件节点"
          : props.data?.codeDescription}
      </p>
      <CustomHandle
        type="target"
        position={Position.Left}
        id={`${props.id}-left`}
        source="left"
      />
      <CustomHandle
        type="source"
        position={Position.Right}
        id={`${props.id}-right`}
        source="right"
      />
    </Card>
  );
};
export default RequestNode;
