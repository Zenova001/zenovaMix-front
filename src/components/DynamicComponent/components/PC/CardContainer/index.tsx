import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import SortableItem from "@/components/SortableItem";
import createFormObj from "@/utils/createFormObj";
import { ProCard } from "@ant-design/pro-components";
import { DndContext, DragOverlay } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useModel } from "@umijs/max";
import { Row } from "antd";
import { useState } from "react";

const CardContainer = (props: any) => {
  const { component } = props;
  const { updateComponent, deleteComponent, copyComponent } = useModel("form");
  const [sortEvent, setSortEvent] = useState<any>(null);
  // 拖拽添加元素
  const onDragEnd = (result: any) => {
    const { over } = result;
    if (!over.id.startsWith("card")) return;
    const type = result.active.data.current.value;
    const item = createFormObj(type);
    updateComponent({
      ...component,
      componentSetting: {
        ...component.componentSetting,
        columns: [...(component.componentSetting?.columns || []), item],
      },
    });
  };
  // 拖拽排序
  const onDragSort = (result: any) => {
    if (!result.active?.id || !result.over?.id) {
      return;
    }
    const { active, over } = result;

    const activeIndex = component.componentSetting?.columns?.findIndex(
      (item: any) => item?.componentId === active.id
    );
    const overIndex = component.componentSetting?.columns?.findIndex(
      (item: any) => item?.componentId === over?.id
    );
    updateComponent({
      ...component,
      componentSetting: {
        ...component.componentSetting,
        columns: arrayMove(
          component.componentSetting?.columns || [],
          activeIndex,
          overIndex
        ),
      },
    });
  };
  return (
    <ProCard title={component.componentSetting?.title || ""}>
      <div className="h-screen overflow-auto">
        <Droppable
          id={`card_${component?.componentId}`} // 唯一标识，关联页签key
          onDragEnd={onDragEnd}
        >
          <DndContext onDragEnd={onDragSort}>
            <Row gutter={[8, 8]}>
              <SortableContext
                items={
                  component.componentSetting?.columns.map(
                    (item: any) => item?.componentId
                  ) || []
                }
                strategy={verticalListSortingStrategy}
              >
                {component.componentSetting?.columns?.map((item: any) => (
                  <SortableItem
                    id={item?.componentId}
                    key={item?.componentId}
                    span={item?.componentSetting?.span ?? 12}
                    component={item}
                    formDesign={"pc"}
                    addField={false}
                    copy={true}
                    onDelete={deleteComponent}
                    toggleDragSort={() => {}}
                    getDraggComponent={setSortEvent}
                  >
                    <DynamicComponent
                      type={item?.componentType ?? ""}
                      component={item}
                      value={item?.componentSetting?.value}
                    />
                  </SortableItem>
                )) || []}
                <DragOverlay className="cursor-grabbing">
                  {sortEvent ? (
                    <div>
                      <div className="bg-gray-400 text-center p-2">
                        {sortEvent?.componentLabel}
                      </div>
                      <div>
                        <DynamicComponent
                          type={sortEvent?.componentType ?? ""}
                          props={sortEvent}
                          component={sortEvent}
                        />
                      </div>
                    </div>
                  ) : null}
                </DragOverlay>
              </SortableContext>
            </Row>
          </DndContext>
        </Droppable>
      </div>
    </ProCard>
  );
};

export default CardContainer;
