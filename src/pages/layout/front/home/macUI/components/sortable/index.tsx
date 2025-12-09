import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ReactNode } from "react";

const SortableItem = (props: {
  id: string;
  children: ReactNode;
  className?: string;
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: props.id });
  const { children, className } = props;
  const styleProps = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={styleProps}
      {...attributes}
      {...listeners}
      className={`${className}`}
    >
      {children}
    </div>
  );
};
export default SortableItem;
