import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Col } from "antd";

const SortableItem = (props: any) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: props.id,
    });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Col span={props.span}>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className='"w-full"'
      >
        {props.children}
      </div>
    </Col>
  );
};
export default SortableItem;
