import objectApi from "@/api/methods/object";
import ApplicationComponent from "@/components/DynamicComponent/application";
import { PlusOutlined } from "@ant-design/icons";
import { ModalForm, ProTable } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Button, message } from "antd";
const DetailedTable = (props: any) => {
  const { componentInfo } = props;
  const {
    selectedObject,
    selectedFormView,
    detailItem,
    setDetailItem,
    actionType,
  } = useModel("application");
  // 获取实例详情信息
  const getObjectInstanceDetailById = async () => {
    const res: any = await objectApi.getObjectInstanceDetailById({
      tableName: selectedObject.tableName,
      id: detailItem?.id,
    });
    setDetailItem(res?.data?.obj ?? {});
  };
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
              (actionType === "add" || actionType === "edit") && (
                <Button key="button" type="primary">
                  <PlusOutlined />
                  新建
                </Button>
              )
            }
            modalProps={{
              title: `新建${componentInfo?.componentLabel}`,
              getContainer: () => document.body,
              closable: false,
              destroyOnHidden: true,
            }}
            onFinish={async (values: any) => {
              if (detailItem) {
                const res: any = await objectApi.updateObjectInstance({
                  coId: selectedObject?.id,
                  coFormViewId: detailItem?.coFormView?.id,
                  tableName: selectedObject?.tableName,
                  entity: {
                    id: detailItem?.id,
                    coFormView: {
                      ...detailItem?.coFormView,
                      pcViewComponentList:
                        detailItem?.coFormView?.pcViewComponentList?.map(
                          (item: any) =>
                            item?.componentId === componentInfo?.componentId
                              ? {
                                  ...item,
                                  componentSetting: {
                                    ...item?.componentSetting,
                                    data: [
                                      ...item?.componentSetting?.data,
                                      values,
                                    ],
                                  },
                                }
                              : item
                        ),
                    },
                  },
                });
                if (res.code === "200") {
                  message.success("新建成功");
                  await getObjectInstanceDetailById();
                  return true;
                } else {
                  return false;
                }
              } else {
                const res: any = await objectApi.addObjectInstance({
                  coId: selectedObject?.id,
                  coFormViewId: selectedFormView?.id,
                  tableName: selectedObject?.tableName,
                  entity: {
                    coFormView: {
                      ...selectedFormView,
                      pcViewComponentList:
                        selectedFormView?.pcViewComponentList?.map(
                          (item: any) =>
                            item?.componentId === componentInfo?.componentId
                              ? {
                                  ...item,
                                  componentSetting: {
                                    ...item?.componentSetting,
                                    data: [
                                      ...item?.componentSetting?.data,
                                      values,
                                    ],
                                  },
                                }
                              : item
                        ),
                    },
                  },
                });
                if (res.code === "200") {
                  message.success("新建成功");
                  await getObjectInstanceDetailById();
                  return true;
                } else {
                  return false;
                }
              }
            }}
          >
            {componentInfo.componentSetting?.columns?.map((item: any) => (
              <ApplicationComponent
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
        dataSource={componentInfo?.componentSetting?.data || []}
        columns={
          componentInfo?.componentSetting?.columns.map((item: any) => ({
            title: item?.componentLabel ?? "",
            dataIndex: item?.componentId ?? "",
            key: item?.componentId ?? "",
            search: true,
          })) || []
        }
      />
    </>
  );
};
export default DetailedTable;
