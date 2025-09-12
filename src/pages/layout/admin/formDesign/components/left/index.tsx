import Draggable from "@/components/Draggable";
import MyIcon from "@/components/MyIcon";
import list from "@/plugins/form/source/list";
import { Col, Row } from "antd";
import { useId } from "react";
const Left = () => {
  return (
    <div className="h-full p-2">
      <Row gutter={10}>
        {list.map((item: any, index: number) => (
          <Col span={12}>
            <Draggable id={useId()} data={item}>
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
      </Row>
    </div>
  );
};
export default Left;
