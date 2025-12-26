import { Position } from "@xyflow/react";
import { Card } from "antd";
import CustomHandle from "../handle";

const InputNode = (props: { id: string; data: any }) => {
  const { id, data } = props;

  return (
    <Card variant="borderless" style={{ width: 300 }}>
      <p className="text-center">{data?.objectName}</p>
      <CustomHandle type="source" position={Position.Right} id={id ?? ""} />
    </Card>
  );
};
export default InputNode;
