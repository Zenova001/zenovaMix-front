import DynamicComponent from "@/components/DynamicComponent/design";
import { ProCard } from "@ant-design/pro-components";
import { Col } from "antd";

const CardContainer = (props: any) => {
  const { component } = props;

  return (
    <ProCard title={component.componentSetting?.title || ""}>
      <div className="h-screen overflow-auto">
        {component.componentSetting?.columns?.map((item: any) => (
          <Col
            span={item?.componentSetting?.span ?? 12}
            key={item?.componentId}
          >
            <DynamicComponent
              type={item?.componentType ?? ""}
              component={item}
              value={item?.componentSetting?.value}
            />
          </Col>
        )) || []}
      </div>
    </ProCard>
  );
};

export default CardContainer;
