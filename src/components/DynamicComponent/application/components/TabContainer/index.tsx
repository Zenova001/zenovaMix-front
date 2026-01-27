import DynamicComponent from "@/components/DynamicComponent/design";
import { PageContainer } from "@ant-design/pro-components";
import { Col } from "antd";

const TabContainer = (props: any) => {
  const { component } = props;
  return (
    <PageContainer
      fixedHeader
      header={{
        title: component.componentSetting?.title || "",
      }}
      tabList={
        component.componentSetting?.tabList?.map((tab: any) => ({
          ...tab,
          children: (
            <div className="h-screen overflow-auto">
              {component.componentSetting?.tabChildComponentList
                ?.find((child: any) => child?.id === tab?.key)
                ?.columns.map((item: any) => (
                  <Col
                    key={item?.componentId}
                    span={item?.componentSetting?.span ?? 12}
                  >
                    <DynamicComponent
                      type={item?.componentType ?? ""}
                      component={item}
                      value={item?.componentSetting?.value}
                    />
                  </Col>
                )) || []}
            </div>
          ),
        })) || []
      }
      tabProps={{
        destroyOnHidden: true,
      }}
    />
  );
};

export default TabContainer;
