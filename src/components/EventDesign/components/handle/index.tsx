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
  source,
  connectionCount = 1,
}: {
  type: HandleType;
  id: string;
  position: Position;
  source: string;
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
      // onConnect={(params) => console.log("handle onConnect", params)}
      style={{ height: 18, borderRadius: 2, backgroundColor: "#40a9ff" }}
      isConnectable={connections.length < connectionCount}
    />
  );
};
export default CustomHandle;
