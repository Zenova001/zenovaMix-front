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
import { useModel } from "@umijs/max";
import { Button, Divider, Space } from "antd";
import { useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
const DetailedTable = (props: any) => {
  const { componentInfo, onChange } = props;
  const { updateComponent, deleteComponent } = useModel("form");
  const [sortEvent, setSortEvent]: any = useState(null);
  const [dragSort, setDragSort] = useState<boolean>(false);
  const selectComponent: any = useContext(FormDesignContext);
  // 拖拽结束事件
  const handleDragEnd = (result: any) => {
    if (result.collisions[0].id !== props.componentInfo?.componentId) return;
    if (result.active.data.current.value === "custom_detailedTable") return;
    if (!dragSort) {
      const type = result.active.data.current.value;
      const item = createFormObj(type);
      updateComponent({
        ...componentInfo,
        componentSetting: {
          ...componentInfo.componentSetting,
          isShowLabel: false,
          columns: [...componentInfo.componentSetting?.columns, item].map(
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
      // setDetailComponent({
      //   ...detailComponent,
      //   componentSetting: {
      //     ...detailComponent.componentSetting,
      //     isShowLabel: false,
      //     columns: [...detailComponent.componentSetting?.columns, item].map(
      //       (item: any) => ({
      //         ...item,
      //         componentSetting: {
      //           ...item.componentSetting,
      //           isShowLabel: false,
      //         },
      //       })
      //     ),
      //   },
      // });
    }
  };
  const dragSortEnd = (result: any) => {
    if (!result.active.id || !result.over?.id) {
      return;
    }
    const { active, over } = result;
    const activeIndex = componentInfo.componentSetting?.columns.findIndex(
      (item: any) => item?.componentId === active.id
    );
    const overIndex = componentInfo.componentSetting?.columns.findIndex(
      (item: any) => item?.componentId === over?.id
    );
    updateComponent({
      ...componentInfo,
      componentSetting: {
        ...componentInfo.componentSetting,
        columns: arrayMove(
          componentInfo.componentSetting?.columns,
          activeIndex,
          overIndex
        ),
      },
    });
    // setDetailComponent({
    //   ...detailComponent,
    //   componentSetting: {
    //     ...detailComponent.componentSetting,
    //     columns: arrayMove(
    //       detailComponent.componentSetting?.columns,
    //       activeIndex,
    //       overIndex
    //     ),
    //   },
    // });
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
      updateComponent({
        ...componentInfo,
        componentSetting: {
          ...componentInfo.componentSetting,
          columns: componentInfo.componentSetting?.columns.map((item: any) =>
            item?.componentId === selectComponent?.componentId
              ? selectComponent
              : item
          ),
        },
      });
    } else {
      updateComponent({
        ...componentInfo,
        componentSetting: {
          ...componentInfo.componentSetting,
          operationConfig: selectComponent,
        },
      });
    }
  }, [selectComponent]);

  return (
    <div className="w-full flex flex-col items-center justify-center gap-2 bg-white">
      <Droppable id={componentInfo?.componentId} onDragEnd={handleDragEnd}>
        <DndContext onDragEnd={dragSortEnd} sensors={sensors}>
          <SortableContext
            id="form-design-table"
            items={componentInfo?.componentSetting?.columns.map(
              (item: any) => item?.componentId
            )}
          >
            {componentInfo?.componentSetting?.columns.length ? (
              <div className="flex flex-nowrap overflow-auto">
                {componentInfo.componentSetting?.columns.map((item: any) => (
                  <SortableItem
                    key={item?.componentId}
                    id={item?.componentId}
                    component={item}
                    span={8}
                    formDesign={"pc"}
                    toggleDragSort={setDragSort}
                    getDraggComponent={setSortEvent}
                    onCopy={(val: any) => {
                      updateComponent({
                        ...componentInfo,
                        componentSetting: {
                          ...componentInfo.componentSetting,
                          columns: [
                            ...componentInfo.componentSetting?.columns,
                            {
                              ...val,
                              componentId: uuidv4(),
                            },
                          ],
                        },
                      });
                    }}
                    onDelete={(val: any) => {
                      updateComponent({
                        ...componentInfo,
                        componentSetting: {
                          ...componentInfo.componentSetting,
                          columns:
                            componentInfo.componentSetting?.columns.filter(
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
                          component={item}
                          value={item?.componentSetting?.value}
                        />
                      </div>
                    </div>
                  </SortableItem>
                ))}
                {componentInfo.componentSetting?.isShowOperation && (
                  <SortableItem
                    id={
                      componentInfo.componentSetting.operationConfig
                        ?.componentId
                    }
                    key={
                      componentInfo.componentSetting.operationConfig
                        ?.componentId
                    }
                    span={8}
                    component={componentInfo.componentSetting.operationConfig}
                    toggleDragSort={setDragSort}
                    getDraggComponent={setSortEvent}
                    formDesign={"pc"}
                    addField={false}
                    copy={false}
                    onDelete={(val: any) => {}}
                  >
                    <div>
                      <div className="bg-gray-400 text-center p-2">
                        {
                          componentInfo.componentSetting.operationConfig
                            ?.componentLabel
                        }
                      </div>
                      <div className="w-full p-1 h-full">
                        <Space wrap>
                          {componentInfo.componentSetting?.operationConfig?.componentSetting?.operations.map(
                            (item: any) => (
                              <Button
                                key={item?.label}
                                color={item?.color}
                                size={
                                  componentInfo.componentSetting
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
                      component={sortEvent}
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
            updateComponent({
              ...componentInfo,
              componentSetting: {
                ...componentInfo.componentSetting,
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
