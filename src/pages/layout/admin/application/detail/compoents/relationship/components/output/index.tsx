import { Position } from "@xyflow/react";
import { Card } from "antd";
import CustomHandle from "../handle";

const OutputNode = (props: { id: string; data: any }) => {
  const { id, data } = props;

  return (
    <Card variant="borderless" style={{ width: 300 }}>
      <p className="text-center">{data?.objectName}</p>
      <CustomHandle type="target" position={Position.Left} id={id ?? ""} />
    </Card>
  );
};
export default OutputNode;
