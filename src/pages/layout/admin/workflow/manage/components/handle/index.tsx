import {
  Handle,
  HandleType,
  Position,
  useNodeConnections,
} from "@xyflow/react";

const CustomHandle = ({
  type,
  id,
  position,
  connectionCount = 1,
}: {
  type: HandleType;
  id: string;
  position: Position;
  source?: string;
  connectionCount?: number | any;
}) => {
  const connections = useNodeConnections({
    handleType: type,
  });

  return (
    <Handle
      type={type}
      id={id}
      position={position}
      style={{ backgroundColor: "#40a9ff" }}
    />
  );
};
export default CustomHandle;
