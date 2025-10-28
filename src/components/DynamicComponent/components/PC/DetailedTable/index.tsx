import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import SortableItem from "@/components/SortableItem";
import createFormObj from "@/utils/createFormObj";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
const DetailedTable = (props: any) => {
  const [components, setComponents] = useState<any>([]);
  const [sortEvent, setSortEvent]: any = useState(null);
  const [addComponent, setAddComponent] = useState<any>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sortIds, setSortIds] = useState<any>([]);
  const [dragSort, setDragSort] = useState<boolean>(false);
  const [selectComponent, setSelectComponent]: any = useState<string | null>(
    null
  );
  // 拖拽结束事件
  const handleDragEnd = (result: any) => {
    if (result.collisions[0].id !== props.componentId) return;
    if (!dragSort) {
      const type = result.active.data.current.value;
      const item = createFormObj(type);
      setActiveId(result.active.id);
      setComponents(
        [...components, item].map((item: any) => ({
          ...item,
          componentSetting: {
            ...item.componentSetting,
            isShowLabel: false,
          },
        }))
      );
    }
  };
  const dragSortEnd = (result: any) => {
    if (!result.active.id || !result.over?.id) {
      return;
    }
    const { active, over } = result;
    const activeIndex = components.findIndex(
      (item: any) => item?.componentId === active.id
    );
    const overIndex = components.findIndex(
      (item: any) => item?.componentId === over?.id
    );
    setComponents((components: any) => {
      return arrayMove(components, activeIndex, overIndex);
    });
  };
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  return (
    <div className="w-full flex items-center justify-center bg-white">
      <Droppable id={props.componentId} onDragEnd={handleDragEnd}>
        <DndContext onDragEnd={dragSortEnd} sensors={sensors}>
          <SortableContext
            id="form-design-table"
            items={components.map((item: any) => item?.componentId)}
          >
            {components.length ? (
              <div className="flex flex-nowrap overflow-auto">
                {components.map((item: any) => (
                  <SortableItem
                    key={item?.componentId}
                    id={item?.componentId}
                    component={item}
                    span={8}
                    formDesign={"pc"}
                    toggleDragSort={setDragSort}
                    getDraggComponent={setSortEvent}
                    activeId={activeId}
                    onCopyComponent={(val: any) => {
                      setComponents([
                        ...components,
                        {
                          ...val,
                          componentId: uuidv4(),
                        },
                      ]);
                    }}
                    onDeleteComponent={(val: any) => {
                      setComponents(
                        components.filter(
                          (item: any) => item?.componentId !== val
                        )
                      );
                      setSelectComponent(null);
                    }}
                  >
                    <div>
                      <div className="bg-gray-400 text-center p-2">
                        {item?.componentLabel}
                      </div>
                      <div>
                        <DynamicComponent
                          type={item?.componentType ?? ""}
                          props={item}
                          value={item?.componentSetting?.value}
                        />
                      </div>
                    </div>
                  </SortableItem>
                ))}
              </div>
            ) : (
              <div className="flex justify-center items-center p-10 h-full w-full">
                拖入组件元素
              </div>
            )}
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
                    />
                  </div>
                </div>
              ) : null}
            </DragOverlay>
          </SortableContext>
        </DndContext>
      </Droppable>
    </div>
  );
};
export default DetailedTable;
