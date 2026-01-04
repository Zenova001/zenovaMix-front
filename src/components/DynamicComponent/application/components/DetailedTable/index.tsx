import ApplicationComponent from "@/components/DynamicComponent/application";
import { PlusOutlined } from "@ant-design/icons";
import { ModalForm, ProTable } from "@ant-design/pro-components";
import { Button } from "antd";
const DetailedTable = (props: any) => {
  const { componentInfo } = props;
  return (
    <>
      <ProTable
        cardBordered
        headerTitle={componentInfo?.componentLabel}
        search={{
          labelWidth: "auto",
        }}
        toolBarRender={() => [
          <ModalForm
            trigger={
              <Button key="button" type="primary">
                <PlusOutlined />
                新建
              </Button>
            }
            modalProps={{
              title: `新建${componentInfo?.componentLabel}`,
              getContainer: () => document.body,
              closable: false,
              destroyOnHidden: true,
              zIndex: 1001,
            }}
          >
            {componentInfo.componentSetting?.columns.map((item: any) => (
              <ApplicationComponent
                type={item?.componentType}
                component={{
                  ...item,
                  componentSetting: {
                    ...item?.componentSetting,
                    isShowLabel: true,
                  },
                }}
              />
            ))}
          </ModalForm>,
        ]}
        options={{
          fullScreen: true,
        }}
        columns={
          componentInfo.componentSetting?.columns.map((item: any) => ({
            title: item?.componentLabel ?? "",
            dataIndex: item?.componentName ?? "",
            key: item?.componentName ?? "",
            render: (text: any, record: any) => (
              <ApplicationComponent
                type={item?.componentType}
                component={item}
              />
            ),
            renderFormItem: (text: any, record: any) => (
              <ApplicationComponent
                type={item?.componentType}
                component={item}
              />
            ),
          })) || []
        }
      />
    </>
  );
};
export default DetailedTable;
