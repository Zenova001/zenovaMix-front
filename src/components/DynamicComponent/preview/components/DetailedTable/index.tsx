import PreviewComponent from "@/components/DynamicComponent/preview";
import { setComponentValueMixKey } from "@/utils/obj";
import { PlusOutlined } from "@ant-design/icons";
import { ModalForm, ProTable } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Button } from "antd";
const DetailedTable = (props: any) => {
  const { componentInfo } = props;
  const { applicationComponents, setApplicationComponents } = useModel("form");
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
            onFinish={async (values: any) => {
              setApplicationComponents((prev: any[]) =>
                prev.map((item: any) =>
                  item.componentId === componentInfo.componentId
                    ? {
                        ...item,
                        componentSetting: {
                          ...item?.componentSetting,
                          columns: setComponentValueMixKey(
                            item?.componentSetting?.columns || [],
                            [],
                            values
                          ),
                        },
                      }
                    : item
                )
              );
            }}
          >
            {componentInfo.componentSetting?.columns.map((item: any) => (
              <PreviewComponent
                type={item?.componentType}
                component={{
                  ...item,
                  componentSetting: {
                    ...item?.componentSetting,
                    isShowLabel: true,
                  },
                }}
                name={item?.componentId}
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
            search: item?.componentSetting?.search ?? false,
            render: (text: any, record: any) => (
              <PreviewComponent type={item?.componentType} component={item} />
            ),
            renderFormItem: (text: any, record: any) => (
              <PreviewComponent type={item?.componentType} component={item} />
            ),
          })) || []
        }
      />
    </>
  );
};
export default DetailedTable;
