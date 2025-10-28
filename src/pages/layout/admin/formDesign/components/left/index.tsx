import Draggable from "@/components/Draggable";
import MyIcon from "@/components/MyIcon";
import list from "@/plugins/form/source/list";
import { DragOverlay } from "@dnd-kit/core";
import { Col, Collapse, Row, Tabs } from "antd";
import { useId } from "react";
import "./index.less";
const Left = (props: any) => {
  const items = [
    {
      key: "1",
      label: "输入组件",
      children: (
        <div className="h-full w-full overflow-hidden">
          <Row>
            {list.map((item: any, index: number) => (
              <Col span={12} key={index}>
                <Draggable id={useId()} data={item} transform={null}>
                  <div
                    className="grab-box flex cursor-grab flex-col items-center p-1 gap-1 justify-center transition-all hover:shadow-md hover:text-[#165dff] min-h-16"
                    // key={index}
                  >
                    <MyIcon iconName={item.icon} size={20} color="#165dff" />
                    <h1 className="text-sm">{item.label}</h1>
                  </div>
                </Draggable>
              </Col>
            ))}
            <DragOverlay dropAnimation={null}>
              {props.dragComponent ? (
                <div className="flex flex-col items-center cursor-grabbing p-1 gap-1 justify-center transition-all border rounded-md hover:border-[#165dff] min-h-16">
                  <MyIcon
                    iconName={props.dragComponent.current?.icon ?? ""}
                    size={20}
                    color="#165dff"
                  />
                  <h1 className="text-sm">
                    {props.dragComponent.current?.label ?? ""}
                  </h1>
                </div>
              ) : null}
            </DragOverlay>
          </Row>
        </div>
      ),
    },
    {
      key: "2",
      label: "布局组件",
      children: null,
    },
    {
      key: "3",
      label: "展示组件",
      children: null,
    },
  ];
  const children = [
    {
      key: "1",
      label: null,
      children: <Collapse items={items} defaultActiveKey={["1", "2", "3"]} />,
      icon: <MyIcon iconName="nova-zujian" size={14} />,
    },
    {
      key: "2",
      label: null,
      children: (
        <div>
          <div className="flex items-center justify-between">
            <span>字段列表</span>
          </div>
        </div>
      ),
      icon: <MyIcon iconName="nova-yewuziduanku" size={16} />,
    },
  ];
  return (
    <div className="h-full">
      <Tabs
        tabPosition="left"
        defaultActiveKey="1"
        items={children}
        className="overflow-hidden h-full left-tab-box"
      />
    </div>
  );
};
export default Left;
