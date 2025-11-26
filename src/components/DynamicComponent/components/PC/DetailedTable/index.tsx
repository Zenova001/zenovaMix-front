import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import MyIcon from "@/components/MyIcon";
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
import { Button, Divider, Space } from "antd";
import { useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
const DetailedTable = (props: any) => {
  const { componentInfo, onChange } = props;
  const [detailComponent, setDetailComponent]: any =
    useState<any>(componentInfo);
  const [sortEvent, setSortEvent]: any = useState(null);
  const [dragSort, setDragSort] = useState<boolean>(false);
  const selectComponent: any = useContext(FormDesignContext);
  // 拖拽结束事件
  const handleDragEnd = (result: any) => {
    if (result.collisions[0].id !== props.componentId) return;
    if (result.active.data.current.value === "custom_detailedTable") return;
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
    if (selectComponent?.componentType !== "custom_operation") {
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
    } else {
      setDetailComponent({
        ...detailComponent,
        componentSetting: {
          ...detailComponent.componentSetting,
          operationConfig: selectComponent,
        },
      });
    }
  }, [selectComponent]);
  useEffect(() => {
    onChange(detailComponent);
  }, [detailComponent]);
  return (
    <div className="w-full flex flex-col items-center justify-center gap-2 bg-white">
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
                {detailComponent.componentSetting?.isShowOperation && (
                  <SortableItem
                    id={
                      detailComponent.componentSetting.operationConfig
                        ?.componentId
                    }
                    key={
                      detailComponent.componentSetting.operationConfig
                        ?.componentId
                    }
                    span={8}
                    component={detailComponent.componentSetting.operationConfig}
                    toggleDragSort={setDragSort}
                    getDraggComponent={setSortEvent}
                    formDesign={"pc"}
                    addField={false}
                    copy={false}
                    onDeleteComponent={(val: any) => {
                      setDetailComponent({
                        ...detailComponent,
                        componentSetting: {
                          ...detailComponent.componentSetting,
                          isShowOperation: false,
                        },
                      });
                    }}
                  >
                    <div>
                      <div className="bg-gray-400 text-center p-2">
                        {
                          detailComponent.componentSetting.operationConfig
                            ?.componentLabel
                        }
                      </div>
                      <div className="w-full p-1 h-full">
                        <Space wrap>
                          {detailComponent.componentSetting?.operationConfig?.componentSetting?.operations.map(
                            (item: any) => (
                              <Button
                                key={item?.label}
                                color={item?.color}
                                size={
                                  detailComponent.componentSetting
                                    ?.operationConfig?.componentSetting?.size
                                }
                              >
                                {item?.label}
                              </Button>
                            )
                          )}
                        </Space>
                      </div>
                    </div>
                  </SortableItem>
                )}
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
      {/* 底部操作键区域 */}
      <Divider variant="dashed" style={{ borderColor: "#ddd" }} dashed>
        <Button
          type="link"
          onClick={() => {
            setDetailComponent({
              ...detailComponent,
              componentSetting: {
                ...detailComponent.componentSetting,
                isShowOperation: true,
              },
            });
          }}
        >
          <div className="flex flex-col items-center justify-center">
            <MyIcon iconName="nova-plus" size={20} />
            新增操作列
          </div>
        </Button>
      </Divider>
    </div>
  );
};
export default DetailedTable;
