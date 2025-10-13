import DynamicComponent from "@/components/DynamicComponent/design";
import SortableItem from "@/components/SortableItem";
import createFormObj from "@/utils/createFormObj";
import { ProForm } from "@ant-design/pro-components";
import {
  closestCenter,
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
import { Layout } from "antd";
import { Form as MobileForm } from "antd-mobile";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Left from "./components/left";
import Right from "./components/right";
import Top from "./components/top";
import "./index.less";
const { Header, Footer, Sider, Content } = Layout;
const topTool = () => {
  return (
    <>
      <Top />
    </>
  );
};
const design = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeComponent, setActiveComponent] = useState(null);
  const [components, setComponents]: any = useState([]);
  const [sortEvent, setSortEvent]: any = useState(null);
  const [selectComponent, setSelectComponent]: any = useState<string | null>(
    null
  );
  const [formDesign, setFormDesign] = useState<any>("pc");
  // 拖拽排序开始
  const dragSortStart = (result: any) => {
    const item = result.active.data.current;
    setSortEvent(item);
  };
  // 拖拽排序中处理
  const dragSortOver = (result: any) => {
    if (!result.active.id || !result.over?.id) {
      return;
    }
    const { active, over } = result;
    const activeIndex = components.findIndex(
      (item: any) => item?.componentId === active?.id
    );
    const overIndex = components.findIndex(
      (item: any) => item?.componentId === over?.id
    );
    setComponents((components: any) => {
      return arrayMove(components, activeIndex, overIndex);
    });
  };
  // 拖拽排序结束
  const dragSortEnd = (result: any) => {
    if (!result.active.id || !result.over?.id) {
      return;
    }
    const { active, over } = result;
    const activeIndex = components.findIndex(
      (item: any) => item?.componentId === active?.id
    );
    const overIndex = components.findIndex(
      (item: any) => item?.componentId === over?.id
    );
    setComponents((components: any) => {
      return arrayMove(components, activeIndex, overIndex);
    });
  };
  // 左侧拖拽开始
  const handleStartDrag = (event: any) => {
    setActiveComponent(event.active.data);
  };
  // 左侧拖拽结束
  const handleEndDrag = (result: any) => {
    const type = result.active.data.current.value;
    const item = createFormObj(type);
    setActiveId(result.active.id);
    setComponents([...components, item]);
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 0,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <>
      <Layout className="flex flex-col h-screen overflow-hidden">
        <Top formDesign={formDesign} onChangeFormDesign={setFormDesign} />
        <Layout
          className="flex-1 overflow-hidden"
          style={{ flex: 1, minHeight: "auto" }}
        >
          <DndContext onDragEnd={handleEndDrag} onDragStart={handleStartDrag}>
            <Sider width="18%" style={{ background: "#fff" }}>
              <Left dragComponent={activeComponent} />
            </Sider>
            {/* 表单设计区域 */}
            <Content className="p-2 overflow-auto">
              {/* PC端表单设计区域 */}
              {formDesign === "pc" && (
                <ProForm
                  submitter={{ render: () => <></> }}
                  grid
                  layout={"horizontal"}
                  rowProps={{ gutter: [8, 8] }}
                >
                  <DndContext
                    onDragStart={dragSortStart}
                    onDragOver={dragSortOver}
                    // onDragEnd={dragSortEnd}
                    sensors={sensors}
                    collisionDetection={closestCenter}
                  >
                    {components.length ? (
                      <SortableContext
                        items={components.map((item: any) => item.componentId)}
                      >
                        {components.map((item: any) => (
                          <SortableItem
                            key={item?.componentId}
                            id={item?.componentId}
                            span={item?.componentSetting?.span ?? 12}
                            formDesign={formDesign}
                            offset={item?.componentSetting?.offset ?? 0}
                            component={item}
                            onChangeCofigComponent={(val: any) => {
                              setSelectComponent(val);
                            }}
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
                            activeIndex={selectComponent?.componentId}
                          >
                            <DynamicComponent
                              type={item?.componentType ?? ""}
                              props={item}
                            />
                          </SortableItem>
                        ))}
                      </SortableContext>
                    ) : (
                      <div className="border border-dashed flex justify-center items-center p-10 w-full">
                        将左侧组件拖入此处
                      </div>
                    )}
                    <DragOverlay className="cursor-grabbing">
                      {sortEvent ? (
                        <div className="w-full border cursor-grabbing bg-white shadow-md">
                          <DynamicComponent
                            type={sortEvent?.componentType ?? ""}
                            props={sortEvent}
                          />
                        </div>
                      ) : null}
                    </DragOverlay>
                  </DndContext>
                </ProForm>
              )}
              {/* 移动端表单设计区域 */}
              {formDesign === "phone" && (
                <div className="bg-gray-100 h-full flex items-center justify-center">
                  {/* <!-- 手机外壳容器 --> */}
                  <div className="phone-shell-shadow phone-border bg-gray-900 aspect-[9/16] w-[357px] relative overflow-hidden">
                    {/* <!-- 手机顶部凹槽（听筒区域） --> */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[120px] h-[16px] bg-black rounded-b-[8px] z-10"></div>

                    {/* <!-- 手机屏幕区域 --> */}
                    <div className="w-full h-full bg-white relative flex flex-col">
                      {/* <!-- 1. 顶部状态栏 --> */}
                      <div className="h-[28px] flex justify-between items-center px-4 text-xs text-black font-medium z-20">
                        <div>9:41</div>
                        <div className="flex items-center space-x-1.5">
                          {/* <!-- 信号强度图标 --> */}
                          <i className="fa fa-signal"></i>
                          {/* <!-- WiFi图标 --> */}
                          <i className="fa fa-wifi"></i>
                          {/* <!-- 电池图标 --> */}
                          <i className="fa fa-battery-three-quarters"></i>
                        </div>
                      </div>

                      {/* <!-- 2. 中间空白内容区 --> */}
                      <div className="flex-1 p-1 overflow-auto bg-gray-50 mobile-form-design">
                        {components.length ? (
                          <MobileForm>
                            <DndContext
                              onDragStart={dragSortStart}
                              onDragOver={dragSortOver}
                              // onDragEnd={dragSortEnd}
                              sensors={sensors}
                              collisionDetection={closestCenter}
                            >
                              <SortableContext
                                items={components.map(
                                  (item: any) => item.componentId
                                )}
                              >
                                {components.map((item: any) => (
                                  <SortableItem
                                    key={item?.componentId}
                                    id={item?.componentId}
                                    span={item?.componentSetting?.span ?? 12}
                                    formDesign={formDesign}
                                    offset={item?.componentSetting?.offset ?? 0}
                                    component={item}
                                    onChangeCofigComponent={(val: any) => {
                                      setSelectComponent(val);
                                    }}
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
                                          (item: any) =>
                                            item?.componentId !== val
                                        )
                                      );
                                      setSelectComponent(null);
                                    }}
                                    activeIndex={selectComponent?.componentId}
                                  >
                                    <MobileForm.Item
                                      name={item?.componentId}
                                      label={
                                        item?.componentSetting?.isShowLabel &&
                                        item.componentLabel
                                      }
                                    >
                                      <DynamicComponent
                                        type={item?.componentType ?? ""}
                                        props={item}
                                        formDesign={formDesign}
                                      />
                                    </MobileForm.Item>
                                  </SortableItem>
                                ))}
                              </SortableContext>
                            </DndContext>
                          </MobileForm>
                        ) : (
                          <div className="border border-dashed flex justify-center items-center p-10 w-full">
                            将左侧组件拖入此处
                          </div>
                        )}
                      </div>

                      {/* <!-- 3. 底部Home键区域 --> */}
                      <div className="h-[60px] flex items-center justify-center z-20 bg-gray-900">
                        <div className="home-key flex items-center justify-center">
                          <i className="fa fa-circle text-white text-xs"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Content>
          </DndContext>
          <Sider
            width="18%"
            style={{ background: "#fff", height: "100%" }}
            className="overflow-hidden"
          >
            <Right
              type={selectComponent?.componentType ?? ""}
              component={selectComponent}
              allComponents={components}
              onChangeComponent={(val: any) => {
                setSelectComponent(val);
                setComponents(
                  components.map((item: any) =>
                    item?.componentId === val?.componentId ? val : item
                  )
                );
              }}
            />
          </Sider>
        </Layout>
      </Layout>
    </>
  );
};

export default design;
