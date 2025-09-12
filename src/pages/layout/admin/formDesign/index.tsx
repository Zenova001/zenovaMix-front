import SortableItem from "@/components/SortableItem";
import createFormObj from "@/utils/createFormObj";
import { ProForm } from "@ant-design/pro-components";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, arrayMove } from "@dnd-kit/sortable";
import { Layout } from "antd";
import { useState } from "react";
import DynamicComponent from "./components/DynamicComponent";
import Left from "./components/left";
import Top from "./components/top";
const { Header, Footer, Sider, Content } = Layout;
const topTool = () => {
  return (
    <>
      <Top />
    </>
  );
};
const design = () => {
  // 拖拽排序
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
  // 左侧拖拽结束
  const handleEndDrag = (result: any) => {
    const type = result.active.data.current.value;
    const item = createFormObj(type);
    setActiveId(result.active.id);
    setComponents([...components, item]);
  };
  const [components, setComponents]: any = useState([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 0,
      },
    })
  );

  return (
    <>
      <Layout>
        <Top />
        <Layout className="flex-1" style={{ flex: 1, minHeight: "auto" }}>
          <DndContext onDragEnd={handleEndDrag}>
            <Sider width="16%" style={{ background: "#fff" }}>
              <Left />
            </Sider>
            <Content className="p-2">
              <ProForm
                submitter={{ render: () => <></> }}
                grid
                layout={"horizontal"}
              >
                <DndContext onDragEnd={dragSortEnd} sensors={sensors}>
                  <SortableContext
                    items={components.map((item: any) => item.componentId)}
                  >
                    {components.map((item: any, index: number) => (
                      <SortableItem
                        key={item?.componentId}
                        id={item?.componentId}
                        span={item?.componentSetting?.span ?? 12}
                      >
                        <DynamicComponent
                          type={item?.componentType ?? ""}
                          label={item?.componentLabel ?? ""}
                        />
                      </SortableItem>
                    ))}
                  </SortableContext>
                </DndContext>
              </ProForm>
            </Content>
          </DndContext>

          <Sider width="20%" style={{ background: "#fff" }}>
            Sider
          </Sider>
        </Layout>
      </Layout>
    </>
  );
};

export default design;
