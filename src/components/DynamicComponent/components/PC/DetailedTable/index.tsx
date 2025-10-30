import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import SortableItem from "@/components/SortableItem";
import { FormDesignContext } from "@/utils/context";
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
import { useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
const DetailedTable = (props: any) => {
  const { component, onDragChange } = props;
  const [detailComponent, setDetailComponent]: any = useState<any>(component);
  const [sortEvent, setSortEvent]: any = useState(null);
  const [dragSort, setDragSort] = useState<boolean>(false);
  const selectComponent: any = useContext(FormDesignContext);
  // 拖拽结束事件
  const handleDragEnd = (result: any) => {
    if (result.collisions[0].id !== props.componentId) return;
    if (!dragSort) {
      const type = result.active.data.current.value;
      const item = createFormObj(type);
      setDetailComponent({
        ...detailComponent,
        componentSetting: {
          ...detailComponent.componentSetting,
          isShowLabel: false,
          columns: [...detailComponent.componentSetting?.columns, item].map(
            (item: any) => ({
              ...item,
              componentSetting: {
                ...item.componentSetting,
                isShowLabel: false,
              },
            })
          ),
        },
      });
    }
  };
  const dragSortEnd = (result: any) => {
    if (!result.active.id || !result.over?.id) {
      return;
    }
    const { active, over } = result;
    const activeIndex = detailComponent.componentSetting?.columns.findIndex(
      (item: any) => item?.componentId === active.id
    );
    const overIndex = detailComponent.componentSetting?.columns.findIndex(
      (item: any) => item?.componentId === over?.id
    );
    setDetailComponent({
      ...detailComponent,
      componentSetting: {
        ...detailComponent.componentSetting,
        columns: arrayMove(
          detailComponent.componentSetting?.columns,
          activeIndex,
          overIndex
        ),
      },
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
  useEffect(() => {
    setDetailComponent({
      ...detailComponent,
      componentSetting: {
        ...detailComponent.componentSetting,
        columns: detailComponent.componentSetting?.columns.map((item: any) =>
          item?.componentId === selectComponent?.componentId
            ? selectComponent
            : item
        ),
      },
    });
  }, [selectComponent]);
  return (
    <div className="w-full flex items-center justify-center bg-white">
      <Droppable id={props.componentId} onDragEnd={handleDragEnd}>
        <DndContext onDragEnd={dragSortEnd} sensors={sensors}>
          <SortableContext
            id="form-design-table"
            items={detailComponent.componentSetting?.columns.map(
              (item: any) => item?.componentId
            )}
          >
            {detailComponent.componentSetting?.columns.length ? (
              <div className="flex flex-nowrap overflow-auto">
                {detailComponent.componentSetting?.columns.map((item: any) => (
                  <SortableItem
                    key={item?.componentId}
                    id={item?.componentId}
                    component={item}
                    span={8}
                    formDesign={"pc"}
                    toggleDragSort={setDragSort}
                    getDraggComponent={setSortEvent}
                    onCopyComponent={(val: any) => {
                      setDetailComponent({
                        ...detailComponent,
                        componentSetting: {
                          ...detailComponent.componentSetting,
                          columns: [
                            ...detailComponent.componentSetting?.columns,
                            {
                              ...val,
                              componentId: uuidv4(),
                            },
                          ],
                        },
                      });
                    }}
                    onDeleteComponent={(val: any) => {
                      setDetailComponent({
                        ...detailComponent,
                        componentSetting: {
                          ...detailComponent.componentSetting,
                          columns:
                            detailComponent.componentSetting?.columns.filter(
                              (item: any) => item?.componentId !== val
                            ),
                        },
                      });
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
