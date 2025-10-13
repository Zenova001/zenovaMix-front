import Draggable from "@/components/Draggable";
import MyIcon from "@/components/MyIcon";
import list from "@/plugins/form/source/list";
import { DragOverlay } from "@dnd-kit/core";
import { Col, Row, Tabs } from "antd";
import { useId } from "react";
import "./index.less";
const Left = (props: any) => {
  const items = [
    {
      key: "1",
      label: "组件",
      children: (
        <div className="h-full w-full overflow-hidden">
          <Row gutter={[8, 8]}>
            {list.map((item: any, index: number) => (
              <Col span={12} key={index}>
                <Draggable id={useId()} data={item} transform={null}>
                  <div
                    className="flex flex-col items-center p-1 gap-1 justify-center transition-all border rounded-md hover:border-[#165dff] min-h-16"
                    key={index}
                  >
                    <MyIcon iconName={item.icon} size={20} color="#165dff" />
                    <h1 className="text-sm">{item.label}</h1>
                  </div>
                </Draggable>
              </Col>
            ))}
            <DragOverlay dropAnimation={null}>
              {props.dragComponent ? (
                <div className="flex flex-col items-center p-1 gap-1 justify-center transition-all border rounded-md hover:border-[#165dff] min-h-16">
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
      icon: <MyIcon iconName="nova-zujian" />,
    },
    {
      key: "2",
      label: "字段",
      children: (
        <div>
          <div className="flex items-center justify-between">
            <span>字段列表</span>
          </div>
        </div>
      ),
      icon: <MyIcon iconName="nova-yewuziduanku" />,
    },
  ];
  return (
    <div className="h-full p-2 ">
      <Tabs
        defaultActiveKey="1"
        items={items}
        className="overflow-hidden h-full left-tab-box"
      />
    </div>
  );
};
export default Left;
