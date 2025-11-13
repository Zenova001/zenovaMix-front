import { useDndMonitor, useDroppable } from "@dnd-kit/core";
// import DynamicComponent from "../DynamicComponent/design";
// import SortableItem from "../SortableItem";

const Droppable = (props: any) => {
  const { noAccepts } = props;
  const { isOver, setNodeRef, active, over } = useDroppable({
    id: props?.id,
  });

  useDndMonitor({
    onDragStart(event) {
      props?.onDragStart?.(event);
    },
    onDragMove(event) {
      props?.onDragMove?.(event);
    },
    onDragOver(event) {
      props?.onDragOver?.(event);
    },
    onDragEnd(event) {
      props?.onDragEnd?.(event);
    },
    onDragCancel(event) {},
  });
  return (
    <div
      ref={setNodeRef}
      className={`w-full h-full p-1 pointer-events-auto overflow-x-hidden overflow-y-auto border-2 transition-all duration-300 ${
        isOver && !noAccepts ? "border-blue-400" : ""
      } ${noAccepts ? "border-red-400" : ""}`}
    >
      {props.children}
    </div>
  );
};
export default Droppable;
