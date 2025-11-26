import { useDroppable } from "@dnd-kit/core";

const Droppable = (props: any) => {
  const { children } = props;
  const { isOver, setNodeRef } = useDroppable({
    id: "droppable",
  });
  const style = {
    color: isOver ? "green" : undefined,
  };

  return (
    <div ref={setNodeRef} style={style}>
      {children}
    </div>
  );
};
export default Droppable;
