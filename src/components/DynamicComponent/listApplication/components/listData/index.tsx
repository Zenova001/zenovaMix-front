import objectApi from "@/api/methods/object";
import AppplictionComponent from "@/components/DynamicComponent/application";
import {
  filterObjKeepValidKeys,
  setComponentValueMixKey,
  showComponetValue,
  showFieldValue,
} from "@/utils/obj";
import {
  CloseOutlined,
  DeleteOutlined,
  DoubleLeftOutlined,
  EditOutlined,
  PlusOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import {
  DrawerForm,
  ProDescriptions,
  ProTable,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Button, Col, message, Modal, Select, Space, Switch } from "antd";
import { useEffect, useRef, useState } from "react";
const ListData = ({ component }: any) => {
  const {
    selectedObject,
    detailItem,
    setDetailItem,
    selectedFormView,
    setSelectedFormView,
  } = useModel("application");
  const [actionType, setActionType] = useState<string>("");
  const [FormBorder, setFormBorder]: any = useState(true);
  // 当前过滤的表单视图
  const [filterFormView, setFilterFormView]: any = useState(
    selectedObject?.coFormViewList?.[0] || []
  );
  const actionRef = useRef<any>(null);
  const [actionOpen, setActionOpen]: any = useState(false);
  const getObjectDataList = async (sendData: any) => {
    // 点击目录树节点，获取表单数据
    const res: any = await objectApi.getObjectInstancePage(sendData);
    return res;
  };
  // 处理表格列
  const handleColumns = () => {
    return (
      filterFormView?.pcViewComponentList?.map((item: any) => ({
        title: item?.componentLabel || "",
        dataIndex:
          filterFormView?.pcViewComponentMappingFieldInfoList?.find(
            (field: any) => field?.componentId === item?.componentId
          )?.fieldName || "",
        key:
          filterFormView?.pcViewComponentMappingFieldInfoList?.find(
            (field: any) => field?.componentId === item?.componentId
          )?.fieldName || "",
        disable: item.isDisabled,
        width: 200,
        minWidth: 200,
        formItemProps: {
          ...item?.componentSetting,
          label: "",
        },
        search: item?.componentSetting?.search,
        render: (_: any, record: any) => (
          <>
            {record.dynamicFieldValues[
              filterFormView?.pcViewComponentMappingFieldInfoList?.find(
                (field: any) => field?.componentId === item?.componentId
              )?.fieldName || ""
            ]
              ? showFieldValue(
                  record.dynamicFieldValues[
                    filterFormView?.pcViewComponentMappingFieldInfoList?.find(
                      (field: any) => field?.componentId === item?.componentId
                    )?.fieldName || ""
                  ],
                  record.coFormView.pcViewComponentList.filter(
                    (comp: any) => comp.componentId === item.componentId
                  )[0]
                )
              : showComponetValue(
                  record.coFormView.pcViewComponentList.filter(
                    (comp: any) => comp.componentId === item.componentId
                  )[0]
                )}
          </>
        ),
        renderFormItem: (value: any, record: any) => (
          <AppplictionComponent
            type={item.componentType}
            component={item}
            label={false}
          />
        ),
      })) || []
    );
  };
  // 删除数据
  const handleDelete = async (id: string) => {
    Modal.confirm({
      title: "确认删除吗？",
      okText: "确认",
      okType: "danger",
      onOk: async () => {
        if (detailItem) {
          const res: any = await objectApi.deleteObjectInstance({
            tableName: selectedObject?.tableName,
            id: id,
          });
          if (res?.code === "200") {
            message.success("删除成功");
            setDetailItem(null);
            setActionOpen(false);
            actionRef.current?.reload();
          }
        }
      },
    });
  };
  useEffect(() => {
    if (selectedObject?.coFormViewList?.[0]) {
      setFilterFormView(selectedObject?.coFormViewList?.[0] || []);
    }
  }, [selectedObject]);
  return (
    <>
      <ProTable
        tableClassName="app-data-table"
        columns={handleColumns()}
        cardBordered
        actionRef={actionRef}
        scroll={{ x: 200 * 5, y: `calc(100vh - 400px)` }}
        request={async (params: any, sort, filter) => {
          const finalFilter = [
            {
              condition: "=",
              field: "1",
              logicalConnectionWord: "AND",
              value: "1",
            },
            {
              condition: "=",
              field: "co_form_view_id",
              logicalConnectionWord: "AND",
              value: filterFormView?.id || "''",
            },
          ];
          const res: any = await getObjectDataList({
            page: params.current,
            size: params.pageSize,
            tableName: selectedObject?.tableName,
            filterConditionList: finalFilter,
          });

          return {
            data: res?.data?.list || [],
            success: true,
            total: res?.data?.total || 0,
          };
        }}
        editable={{
          type: "multiple",
        }}
        pagination={{
          showSizeChanger: true,
        }}
        columnsState={{
          persistenceKey: "pro-table-singe-demos",
          persistenceType: "localStorage",
        }}
        rowKey="id"
        search={{
          labelWidth: "auto",
        }}
        options={{
          fullScreen: true,
        }}
        form={{
          // 由于配置了 transform，提交的参数与定义的不同这里需要转化一下
          syncToUrl: (values, type) => {
            if (type === "get") {
              return {
                ...values,
                created_at: [values.startTime, values.endTime],
              };
            }
            return values;
          },
        }}
        dateFormatter="string"
        headerTitle={selectedObject?.objectName || "高级表格"}
        toolBarRender={() => [
          <Select
            key="select"
            style={{ width: 160 }}
            value={
              component?.componentSetting?.defaultFormView ||
              filterFormView?.id ||
              ""
            }
            onChange={(value: any) => {
              setFilterFormView(
                selectedObject?.coFormViewList?.find(
                  (item: any) => item?.id === value
                )
              );
              actionRef.current?.reload();
            }}
            options={selectedObject?.coFormViewList?.map((item: any) => ({
              label: item?.coFormViewName || "",
              value: item?.id || "",
            }))}
          />,
          <Button
            key="button"
            type="primary"
            onClick={(e) => {
              setActionType("add");
              setDetailItem(null);
              setActionOpen(true);
            }}
          >
            <PlusOutlined />
            新建
          </Button>,
        ]}
        onRow={(record: any) => ({
          onDoubleClick: () => {
            setActionType("detail");
            setDetailItem(record);
            setActionOpen(true);
          },
        })}
      />
      {/* 新增/编辑抽屉 */}
      <DrawerForm
        title={
          <div className="flex justify-between items-center">
            <h3>
              {detailItem?.data_name ??
                `${selectedObject?.objectName}${
                  actionType === "add" ? "新增" : "编辑/详情"
                }`}
            </h3>
            <Space>
              <Switch
                unCheckedChildren="无边框"
                checkedChildren="边框"
                value={FormBorder}
                onChange={(value: any) => {
                  setFormBorder(value);
                }}
              />
              <Select
                size="small"
                style={{ width: 120 }}
                value={selectedFormView?.id || ""}
                onChange={(value: any) => {
                  setSelectedFormView(
                    selectedObject?.coFormViewList?.find(
                      (item: any) => item?.id === value
                    )
                  );
                }}
                options={selectedObject?.coFormViewList?.map((item: any) => ({
                  label: item.coFormViewName,
                  value: item.id,
                }))}
              />
              {(actionType === "detail" || actionType === "edit") && (
                <>
                  <Button
                    danger
                    size="small"
                    variant="filled"
                    onClick={() => handleDelete(detailItem?.id)}
                  >
                    <DeleteOutlined />
                    删除
                  </Button>
                </>
              )}
              {actionType !== "add" && (
                <>
                  {actionType === "edit" ? (
                    <Button
                      size="small"
                      color="cyan"
                      onClick={() => {
                        setActionType("detail");
                      }}
                    >
                      <DoubleLeftOutlined />
                      取消编辑
                    </Button>
                  ) : (
                    <Button
                      type="primary"
                      size="small"
                      onClick={() => {
                        setActionType("edit");
                      }}
                    >
                      <EditOutlined />
                      编辑
                    </Button>
                  )}
                </>
              )}

              <Button size="small" onClick={() => setActionOpen(false)}>
                <CloseOutlined />
                关闭
              </Button>
            </Space>
          </div>
        }
        drawerProps={{
          destroyOnHidden: true,
          onClose: () => setActionOpen(false),

          maskClosable: false,
          closable: false,
          footer: null,
        }}
        grid
        width={"60%"}
        trigger={null}
        open={actionOpen}
        onFinish={async (values: any) => {
          if (actionType === "add") {
            const res: any = await objectApi.addObjectInstance({
              coId: selectedObject?.id,
              coFormViewId: selectedFormView?.id,
              tableName: selectedObject?.tableName,
              entity: {
                coFormView: {
                  ...selectedFormView,
                  pcViewComponentList: setComponentValueMixKey(
                    selectedFormView?.pcViewComponentList || [],
                    selectedFormView?.pcViewComponentMappingFieldInfoList || [],
                    values
                  ),
                },
                dynamicFields: filterObjKeepValidKeys(
                  values,
                  selectedFormView?.pcViewComponentMappingFieldInfoList?.map(
                    (item: any) => item.fieldName
                  )
                ),
              },
            });
            if (res.code === "200") {
              message.success(res.msg || "保存成功");
              setDetailItem(null);
              actionRef.current?.reload();
            }
          } else {
            const res: any = await objectApi.updateObjectInstance({
              coId: selectedObject?.id,
              coFormViewId: detailItem?.coFormView?.id,
              tableName: selectedObject?.tableName,
              entity: {
                id: detailItem?.id,
                coFormView: {
                  ...detailItem?.coFormView,
                  pcViewComponentList: setComponentValueMixKey(
                    detailItem?.coFormView?.pcViewComponentList || [],
                    detailItem?.coFormView
                      ?.pcViewComponentMappingFieldInfoList || [],
                    values
                  ),
                },
                dynamicFields: filterObjKeepValidKeys(
                  values,
                  detailItem?.coFormView?.pcViewComponentMappingFieldInfoList?.map(
                    (item: any) => item.fieldName
                  )
                ),
              },
            });
            if (res.code === "200") {
              message.success(res.msg || "保存成功");
              setDetailItem(null);
              setActionOpen(false);
              actionRef.current?.reload();
            }
          }
        }}
        submitTimeout={2000}
        submitter={{
          render: (props: any) => (
            <>
              {actionType !== "detail" && (
                <Button type="primary" onClick={props.submit}>
                  <SaveOutlined />
                  保存
                </Button>
              )}
            </>
          ),
        }}
      >
        {FormBorder ? (
          <>
            {actionType === "add" ? (
              <>
                <ProDescriptions
                  bordered
                  className="w-full"
                  column={24}
                  columns={selectedFormView?.pcViewComponentList
                    ?.filter(
                      (item: any) =>
                        item.componentType !== "custom_detailedTable"
                    )
                    .map((item: any) => ({
                      title: item?.componentLabel ?? "",
                      key: selectedObject?.customTable?.ctFieldList?.find(
                        (field: any) => field.componentId === item.componentId
                      )?.fieldName,
                      span: item?.componentSetting?.span ?? 24,
                      dataIndex: selectedObject?.customTable?.ctFieldList?.find(
                        (field: any) => field.componentId === item.componentId
                      )?.fieldName,
                      copyable: true,
                      ellipsis: true,
                      render: (text: any) => (
                        <AppplictionComponent
                          type={item.componentType}
                          name={
                            selectedFormView?.pcViewComponentMappingFieldInfoList?.find(
                              (field: any) =>
                                field.componentId === item.componentId
                            )?.fieldName ?? item?.componentId
                          }
                          component={{
                            ...item,
                            componentSetting: {
                              ...item.componentSetting,
                              isShowLabel: false,
                            },
                          }}
                        />
                      ),
                    }))}
                />

                {selectedFormView?.pcViewComponentList
                  ?.filter(
                    (item: any) => item.componentType === "custom_detailedTable"
                  )
                  ?.map((item: any) => (
                    <Col
                      span={item?.componentSetting?.span ?? 24}
                      style={{
                        padding: 0,
                        marginTop: "12px",
                      }}
                    >
                      <AppplictionComponent
                        type={item.componentType}
                        component={item}
                        name={
                          detailItem?.coFormView?.pcViewComponentMappingFieldInfoList?.find(
                            (field: any) =>
                              field.componentId === item.componentId
                          )?.fieldName ?? item.componentId
                        }
                      />
                    </Col>
                  ))}
              </>
            ) : (
              <>
                <ProDescriptions
                  bordered
                  className="w-full"
                  column={24}
                  columns={detailItem?.coFormView?.pcViewComponentList
                    ?.filter(
                      (item: any) =>
                        item.componentType !== "custom_detailedTable"
                    )
                    .map((item: any) => ({
                      title: item?.componentLabel ?? "",
                      key: selectedObject?.customTable?.ctFieldList?.find(
                        (field: any) => field.componentId === item.componentId
                      )?.fieldName,
                      span: item?.componentSetting?.span ?? 24,
                      dataIndex: selectedObject?.customTable?.ctFieldList?.find(
                        (field: any) => field.componentId === item.componentId
                      )?.fieldName,
                      copyable: true,
                      ellipsis: true,
                      render: (text: any) => (
                        <>
                          {actionType === "edit" ? (
                            <AppplictionComponent
                              type={item.componentType}
                              name={
                                selectedFormView?.pcViewComponentMappingFieldInfoList?.find(
                                  (field: any) =>
                                    field.componentId === item.componentId
                                )?.fieldName ?? item?.componentId
                              }
                              component={{
                                ...item,
                                componentSetting: {
                                  ...item.componentSetting,
                                  isShowLabel: false,
                                },
                              }}
                            />
                          ) : (
                            showComponetValue(item)
                          )}
                        </>
                      ),
                    }))}
                />
                {detailItem?.coFormView?.pcViewComponentList
                  ?.filter(
                    (item: any) => item.componentType === "custom_detailedTable"
                  )
                  ?.map((item: any) => (
                    <Col
                      span={item?.componentSetting?.span ?? 24}
                      style={{
                        padding: 0,
                        marginTop: "12px",
                      }}
                    >
                      <AppplictionComponent
                        type={item.componentType}
                        component={item}
                        name={
                          detailItem?.coFormView?.pcViewComponentMappingFieldInfoList?.find(
                            (field: any) =>
                              field.componentId === item.componentId
                          )?.fieldName ?? item.componentId
                        }
                      />
                    </Col>
                  ))}
              </>
            )}
          </>
        ) : (
          <>
            {actionType === "add" ? (
              <>
                {selectedFormView?.pcViewComponentList?.map((item: any) => (
                  <Col
                    span={item?.componentSetting?.span ?? 24}
                    key={item?.componentId}
                  >
                    <AppplictionComponent
                      type={item?.componentType}
                      component={item}
                      name={
                        selectedFormView?.pcViewComponentMappingFieldInfoList?.find(
                          (field: any) => field.componentId === item.componentId
                        )?.fieldName ?? item?.componentId
                      }
                    />
                  </Col>
                ))}
              </>
            ) : (
              <>
                {detailItem?.coFormView?.pcViewComponentList
                  ?.filter(
                    (item: any) => item.componentType !== "custom_detailedTable"
                  )
                  ?.map((item: any) => (
                    <Col
                      span={item?.componentSetting?.span ?? 24}
                      key={item?.componentId}
                    >
                      {actionType === "edit" ? (
                        <AppplictionComponent
                          type={item?.componentType}
                          component={item}
                          name={
                            selectedFormView?.pcViewComponentMappingFieldInfoList?.find(
                              (field: any) =>
                                field.componentId === item.componentId
                            )?.fieldName ?? item?.componentId
                          }
                        />
                      ) : (
                        <div className="mb-2">
                          <p>
                            {item?.componentLabel}：
                            <span>{showComponetValue(item)}</span>
                          </p>
                        </div>
                      )}
                    </Col>
                  ))}
                {detailItem?.coFormView?.pcViewComponentList
                  ?.filter(
                    (item: any) => item.componentType === "custom_detailedTable"
                  )
                  ?.map((item: any) => (
                    <Col
                      span={item?.componentSetting?.span ?? 24}
                      key={item?.componentId}
                    >
                      <AppplictionComponent
                        type={item?.componentType}
                        component={item}
                        name={
                          selectedFormView?.pcViewComponentMappingFieldInfoList?.find(
                            (field: any) =>
                              field.componentId === item.componentId
                          )?.fieldName ?? item?.componentId
                        }
                      />
                    </Col>
                  ))}
              </>
            )}
          </>
        )}
      </DrawerForm>
    </>
  );
};
export default ListData;
