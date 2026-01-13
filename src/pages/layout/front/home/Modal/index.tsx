import { applicationApi } from "@/api/methods/application";
import objectApi from "@/api/methods/object";
import AppplictionComponent from "@/components/DynamicComponent/application";
import ListApplicationComponent from "@/components/DynamicComponent/listApplication";
import MyIcon from "@/components/MyIcon";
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
  SaveOutlined,
} from "@ant-design/icons";
import type { ActionType } from "@ant-design/pro-components";
import { DrawerForm, ProDescriptions } from "@ant-design/pro-components";
import {
  history,
  Navigate,
  useLocation,
  useModel,
  useParams,
} from "@umijs/max";
import {
  Button,
  Col,
  Empty,
  Input,
  Layout,
  message,
  Modal,
  Row,
  Select,
  Space,
  Switch,
  Tabs,
  Tree,
} from "antd";
import { useEffect, useRef, useState } from "react";
import "./index.less";

type GithubIssueItem = {
  url: string;
  id: number;
  number: number;
  title: string;
  labels: {
    name: string;
    color: string;
  }[];
  state: string;
  comments: number;
  created_at: string;
  updated_at: string;
  closed_at?: string;
};
const { Sider, Header, Content, Footer } = Layout;
const { DirectoryTree } = Tree;
const Dialog = ({ open, close, ...props }: any) => {
  const [fullScreen, setFullScreen] = useState(false);
  const { initialState } = useModel("@@initialState");
  const isMobile = initialState?.isMobile || false;
  const { search } = useLocation();
  const params = useParams();
  const appId = new URLSearchParams(search).get("appId");
  const [objectId, setObjectId] = useState(
    new URLSearchParams(search).get("objectId") || ""
  );
  const {
    selectedObject,
    setSelectedObject,
    selectedFormView,
    setSelectedFormView,
    detailItem,
    setDetailItem,
    actionType,
    setActionType,
  } = useModel("application");

  const actionRef = useRef<ActionType>(null);
  // 获取应用详情
  const [appInfo, setAppInfo]: any = useState<GithubIssueItem>();
  // 目录树
  const [treeData, setTreeData]: any = useState<GithubIssueItem[]>([]);
  // total 总数
  const [total, setTotal]: any = useState(0);

  const [actionOpen, setActionOpen]: any = useState(false);
  // 对象表单视图信息以及字段信息
  const [formViewAndField, setFormViewAndField]: any = useState<
    GithubIssueItem[]
  >([]);
  // 当前过滤的表单视图
  const [filterFormView, setFilterFormView]: any = useState([]);
  // 边框
  const [FormBorder, setFormBorder]: any = useState(true);
  const getObjectDataList = async (sendData: any) => {
    // 点击目录树节点，获取表单数据
    const res: any = await objectApi.getObjectInstancePage(sendData);
    setTotal(res?.total || 0);
    return res;
  };
  // 目录树点击事件
  const onTreeNodeClick = async (node: any) => {
    setSelectedObject(node);
    actionRef.current?.reload();
    history.push(`/home/macui/app?appId=${appId}&objectId=${node?.id}`);
    setObjectId(node?.id || "");
  };
  const header = () => (
    <div className="px-2 py-1 shadow-md">
      <Row>
        <Col span={8}>
          {/* 头部左侧 */}
          <div className="flex items-center gap-4 ">
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => history.back()}
            >
              <MyIcon iconName="nova-fanhui" />
              <span className="text-xs">返回</span>
            </div>
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => history.push(`/home/${params.uiType}`)}
            >
              <MyIcon iconName="nova-shouye" />
              <span className=" text-xs">桌面</span>
            </div>
          </div>
        </Col>
        <Col span={8}>
          <p className="text-center text-xs">
            {appInfo?.applicationName || ""}
          </p>
        </Col>
        <Col span={8}>
          {/* 头部右侧 */}
          <div className="flex items-center justify-end gap-4">
            <div
              className="md:flex items-center gap-1 cursor-pointer hidden"
              onClick={() => history.push(`/home/${params.uiType}`)}
            >
              <MyIcon iconName="nova-zuixiaohua1" size={14} />
            </div>
            <div
              className="md:flex items-center gap-1 cursor-pointer hidden"
              onClick={() => setFullScreen(!fullScreen)}
            >
              {fullScreen ? (
                <MyIcon iconName="nova-zuidahua" size={14} />
              ) : (
                <MyIcon iconName="nova-chuangkouzuidahua" size={14} />
              )}
            </div>
            <div className="flex items-center gap-1 cursor-pointer">
              <MyIcon
                iconName="nova-guanbi"
                size={14}
                onClick={() => history.push(`/home/${params.uiType}`)}
              />
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
  // 获取实例详情信息
  const getObjectInstanceDetailById = async (id: string) => {
    const res: any = await objectApi.getObjectInstanceDetailById({
      tableName: selectedObject?.tableName,
      id,
    });
    setDetailItem(res?.data?.obj ?? {});
  };
  // app应用界面
  const Application = () => {
    const getAppInfo = async () => {
      if (!appId) return;
      const res: any = await applicationApi.getApplicationInfoById({
        id: appId,
      });
      setAppInfo(res?.data?.objInfo || {});
      setTreeData(
        formatTreeData(
          res?.data?.objInfo?.customObjectCategoryTree ||
            res?.data?.objInfo?.customObjectList ||
            []
        )
      );
      getObjectInfo(
        objectId || res?.data?.objInfo?.customObjectList?.[0]?.id || {}
      );
    };
    // 根据ID获取表单信息
    const getObjectInfo = async (id: string) => {
      const res: any = await objectApi.getObjectById({
        coId: id,
        body: ["CoListView", "CustomTable", "CoFormView"],
      });
      if (res.code === "200") {
        setSelectedObject(res?.data || {});
        setFormViewAndField(res?.data || {});
        setSelectedFormView(res?.data?.coFormViewList?.[0] || {});
        setFilterFormView(res?.data?.coFormViewList?.[0] || []);
      }
    };
    const [hoveredDataId, setHoveredDataId] = useState<string | null>(null);
    const [clickedDataId, setClickedDataId] = useState<string | null>(null);
    useEffect(() => {
      getAppInfo();
    }, [appId]);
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
            <div
              className="w-full h-full justify-between items-center flex"
              onMouseEnter={() => setHoveredDataId(item.id + record.id)}
              onMouseLeave={() => setHoveredDataId(null)}
            >
              {item.id + record.id === clickedDataId ? (
                <AppplictionComponent
                  type={item.componentType}
                  component={item}
                  label={false}
                />
              ) : (
                <>
                  {record.dynamicFieldValues[
                    filterFormView?.pcViewComponentMappingFieldInfoList?.find(
                      (field: any) => field?.componentId === item?.componentId
                    )?.fieldName || ""
                  ]
                    ? showFieldValue(
                        record.dynamicFieldValues[
                          filterFormView?.pcViewComponentMappingFieldInfoList?.find(
                            (field: any) =>
                              field?.componentId === item?.componentId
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
              )}
              {item.id + record.id === hoveredDataId && (
                <div
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setClickedDataId(item.id + record.id);
                  }}
                >
                  <MyIcon iconName="nova-bianji" color="#fff" />
                </div>
              )}
            </div>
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

    // 递归处理树形结构，转换为 DirectoryTree 组件需要的格式
    const formatTreeData = (rawData = []) => {
      // 递归处理（支持未来可能出现的子节点 children）
      const transformNode = (node: any) => {
        // 1. 过滤掉 icon 字段，保留其他需要的字段（如 id, formName, isGroup, hover, children）
        const { icon, ...restNode } = node;
        return {
          title: restNode?.objectName || "", // 显示文本
          key: restNode.id, // 唯一标识
          ...restNode, // 透传其他字段（isGroup, hover, children 等）
          // 3. 若有子节点，递归转换（提前兼容层级结构）
          children: restNode.children
            ? restNode.children.map(transformNode)
            : [],
        };
      };

      // 对原始数据数组的每个节点执行转换
      return rawData.map(transformNode);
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

    return (
      <>
        {isMobile ? (
          <Navigate
            to={`/home/macui/mobile/form?appId=${appId}`}
            replace={true}
          />
        ) : (
          <div className="h-full w-full overflow-y-auto overflow-x-hidden">
            <div className="h-full overflow-hidden">
              <Layout style={{ height: "100%", minHeight: "auto" }}>
                {appInfo?.customObjectList?.length ? (
                  <>
                    <Sider
                      width="18%"
                      style={{
                        backgroundColor: "transparent",
                        padding: "4px",
                        borderRight: "1px solid rgba(253, 253, 253, 0.12)",
                      }}
                    >
                      {selectedObject?.id && (
                        <>
                          <div className="w-full h-full bg-white p-1 rounded-md">
                            <div className="mb-2">
                              <Input.Search
                                name="search"
                                placeholder="请输入表单/分组名称"
                                enterButton
                              />
                            </div>
                            <DirectoryTree
                              icon={null}
                              defaultSelectedKeys={[
                                objectId ? objectId : selectedObject?.id,
                              ]}
                              fieldNames={{
                                title: "objectName",
                                key: "id",
                                children: "children",
                              }}
                              titleRender={(node: any) => {
                                if (node.isGroup) {
                                  return (
                                    <div className="flex items-center gap-2">
                                      <MyIcon iconName="nova-Group" />
                                      {node?.objectName || ""}
                                    </div>
                                  );
                                }
                                return (
                                  <div
                                    className="flex items-center gap-2"
                                    onClick={() => onTreeNodeClick(node)}
                                  >
                                    <MyIcon iconName="nova-gform" />
                                    {node?.objectName || ""}
                                  </div>
                                );
                              }}
                              draggable
                              defaultExpandAll
                              treeData={treeData}
                            />
                          </div>
                        </>
                      )}
                    </Sider>
                    <Layout>
                      <Content
                        style={{
                          padding: "4px",
                          height: "calc(100vh - 100px)",
                          overflowY: "auto",
                        }}
                      >
                        {selectedObject && filterFormView?.id ? (
                          <Tabs
                            type="card"
                            items={[
                              ...formViewAndField.coListViewList?.map(
                                (item: any) => ({
                                  label: item?.coListViewName || "",
                                  key: item?.id || "",
                                  children: (
                                    <Row
                                      gutter={[8, 8]}
                                      id={"list-content-box"}
                                    >
                                      {item.pcViewComponentList.map(
                                        (comp: any) => (
                                          <Col
                                            span={
                                              comp?.componentSetting?.span || 12
                                            }
                                          >
                                            <ListApplicationComponent
                                              component={comp}
                                            />
                                          </Col>
                                        )
                                      )}
                                    </Row>
                                  ),
                                })
                              ),
                            ]}
                          />
                        ) : (
                          // <ProTable<GithubIssueItem>
                          //   tableClassName="app-data-table"
                          //   columns={handleColumns()}
                          //   actionRef={actionRef}
                          //   cardBordered
                          //   request={async (params: any, sort, filter) => {
                          //     const finalFilter = [
                          //       {
                          //         condition: "=",
                          //         field: "1",
                          //         logicalConnectionWord: "AND",
                          //         value: "1",
                          //       },
                          //       {
                          //         condition: "=",
                          //         field: "co_form_view_id",
                          //         logicalConnectionWord: "AND",
                          //         value: filterFormView?.id || "''",
                          //       },
                          //     ];
                          //     const res: any = await getObjectDataList({
                          //       page: params.current,
                          //       size: params.pageSize,
                          //       tableName: selectedObject?.tableName,
                          //       filterConditionList: finalFilter,
                          //     });

                          //     return {
                          //       data: res?.data?.list || [],
                          //       success: true,
                          //       total: res?.data?.total || 0,
                          //     };
                          //   }}
                          //   scroll={{ x: 200 * 5, y: `calc(100vh - 400px)` }}
                          //   editable={{
                          //     type: "multiple",
                          //   }}
                          //   pagination={{
                          //     showSizeChanger: true,
                          //   }}
                          //   columnsState={{
                          //     persistenceKey: "pro-table-singe-demos",
                          //     persistenceType: "localStorage",
                          //   }}
                          //   rowKey="id"
                          //   search={{
                          //     labelWidth: "auto",
                          //   }}
                          //   options={{
                          //     fullScreen: true,
                          //   }}
                          //   form={{
                          //     // 由于配置了 transform，提交的参数与定义的不同这里需要转化一下
                          //     syncToUrl: (values, type) => {
                          //       if (type === "get") {
                          //         return {
                          //           ...values,
                          //           created_at: [
                          //             values.startTime,
                          //             values.endTime,
                          //           ],
                          //         };
                          //       }
                          //       return values;
                          //     },
                          //   }}
                          //   dateFormatter="string"
                          //   headerTitle={
                          //     selectedObject?.objectName || "高级表格"
                          //   }
                          //   toolBarRender={() => [
                          //     <Select
                          //       key="select"
                          //       style={{ width: 160 }}
                          //       value={filterFormView?.id || ""}
                          //       onChange={(value: any) => {
                          //         setFilterFormView(
                          //           formViewAndField?.coFormViewList?.find(
                          //             (item: any) => item?.id === value
                          //           )
                          //         );
                          //       }}
                          //       options={formViewAndField?.coFormViewList?.map(
                          //         (item: any) => ({
                          //           label: item?.coFormViewName || "",
                          //           value: item?.id || "",
                          //         })
                          //       )}
                          //     />,
                          //     <Button
                          //       key="button"
                          //       type="primary"
                          //       onClick={(e) => {
                          //         e.stopPropagation();
                          //         setActionType("add");
                          //         setActionOpen(true);
                          //       }}
                          //     >
                          //       新建
                          //     </Button>,
                          //   ]}
                          //   onRow={(record: any) => ({
                          //     onDoubleClick: () => {
                          //       getObjectInstanceDetailById(record?.id);
                          //       setActionType("detail");
                          //       setActionOpen(true);
                          //     },
                          //   })}
                          // />
                          <Empty description="暂无数据" />
                        )}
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
                                      formViewAndField?.coFormViewList?.find(
                                        (item: any) => item?.id === value
                                      )
                                    );
                                  }}
                                  options={formViewAndField?.coFormViewList?.map(
                                    (item: any) => ({
                                      label: item.coFormViewName,
                                      value: item.id,
                                    })
                                  )}
                                />
                                {(actionType === "detail" ||
                                  actionType === "edit") && (
                                  <>
                                    <Button
                                      danger
                                      size="small"
                                      variant="filled"
                                      onClick={() =>
                                        handleDelete(detailItem?.id)
                                      }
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

                                <Button
                                  size="small"
                                  onClick={() => setActionOpen(false)}
                                >
                                  <CloseOutlined />
                                  关闭
                                </Button>
                              </Space>
                            </div>
                          }
                          drawerProps={{
                            destroyOnHidden: true,
                            onClose: () => setActionOpen(false),
                            getContainer: false,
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
                              const res: any =
                                await objectApi.addObjectInstance({
                                  coId: selectedObject?.id,
                                  coFormViewId: selectedFormView?.id,
                                  tableName: selectedObject?.tableName,
                                  entity: {
                                    coFormView: {
                                      ...selectedFormView,
                                      pcViewComponentList:
                                        setComponentValueMixKey(
                                          selectedFormView?.pcViewComponentList ||
                                            [],
                                          selectedFormView?.pcViewComponentMappingFieldInfoList ||
                                            [],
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
                              const res: any =
                                await objectApi.updateObjectInstance({
                                  coId: selectedObject?.id,
                                  coFormViewId: detailItem?.coFormView?.id,
                                  tableName: selectedObject?.tableName,
                                  entity: {
                                    id: detailItem?.id,
                                    coFormView: {
                                      ...detailItem?.coFormView,
                                      pcViewComponentList:
                                        setComponentValueMixKey(
                                          detailItem?.coFormView
                                            ?.pcViewComponentList || [],
                                          detailItem?.coFormView
                                            ?.pcViewComponentMappingFieldInfoList ||
                                            [],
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
                                          item.componentType !==
                                          "custom_detailedTable"
                                      )
                                      .map((item: any) => ({
                                        title: item?.componentLabel ?? "",
                                        key: formViewAndField?.customTable?.ctFieldList?.find(
                                          (field: any) =>
                                            field.componentId ===
                                            item.componentId
                                        )?.fieldName,
                                        span:
                                          item?.componentSetting?.span ?? 24,
                                        dataIndex:
                                          formViewAndField?.customTable?.ctFieldList?.find(
                                            (field: any) =>
                                              field.componentId ===
                                              item.componentId
                                          )?.fieldName,
                                        copyable: true,
                                        ellipsis: true,
                                        render: (text: any) => (
                                          <AppplictionComponent
                                            type={item.componentType}
                                            name={
                                              selectedFormView?.pcViewComponentMappingFieldInfoList?.find(
                                                (field: any) =>
                                                  field.componentId ===
                                                  item.componentId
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
                                      (item: any) =>
                                        item.componentType ===
                                        "custom_detailedTable"
                                    )
                                    ?.map((item: any) => (
                                      <Col
                                        span={
                                          item?.componentSetting?.span ?? 24
                                        }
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
                                                field.componentId ===
                                                item.componentId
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
                                          item.componentType !==
                                          "custom_detailedTable"
                                      )
                                      .map((item: any) => ({
                                        title: item?.componentLabel ?? "",
                                        key: formViewAndField?.customTable?.ctFieldList?.find(
                                          (field: any) =>
                                            field.componentId ===
                                            item.componentId
                                        )?.fieldName,
                                        span:
                                          item?.componentSetting?.span ?? 24,
                                        dataIndex:
                                          formViewAndField?.customTable?.ctFieldList?.find(
                                            (field: any) =>
                                              field.componentId ===
                                              item.componentId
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
                                                      field.componentId ===
                                                      item.componentId
                                                  )?.fieldName ??
                                                  item?.componentId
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
                                      (item: any) =>
                                        item.componentType ===
                                        "custom_detailedTable"
                                    )
                                    ?.map((item: any) => (
                                      <Col
                                        span={
                                          item?.componentSetting?.span ?? 24
                                        }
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
                                                field.componentId ===
                                                item.componentId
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
                                  {selectedFormView?.pcViewComponentList?.map(
                                    (item: any) => (
                                      <Col
                                        span={
                                          item?.componentSetting?.span ?? 24
                                        }
                                        key={item?.componentId}
                                      >
                                        <AppplictionComponent
                                          type={item?.componentType}
                                          component={item}
                                          name={
                                            selectedFormView?.pcViewComponentMappingFieldInfoList?.find(
                                              (field: any) =>
                                                field.componentId ===
                                                item.componentId
                                            )?.fieldName ?? item?.componentId
                                          }
                                        />
                                      </Col>
                                    )
                                  )}
                                </>
                              ) : (
                                <>
                                  {detailItem?.coFormView?.pcViewComponentList
                                    ?.filter(
                                      (item: any) =>
                                        item.componentType !==
                                        "custom_detailedTable"
                                    )
                                    ?.map((item: any) => (
                                      <Col
                                        span={
                                          item?.componentSetting?.span ?? 24
                                        }
                                        key={item?.componentId}
                                      >
                                        {actionType === "edit" ? (
                                          <AppplictionComponent
                                            type={item?.componentType}
                                            component={item}
                                            name={
                                              selectedFormView?.pcViewComponentMappingFieldInfoList?.find(
                                                (field: any) =>
                                                  field.componentId ===
                                                  item.componentId
                                              )?.fieldName ?? item?.componentId
                                            }
                                          />
                                        ) : (
                                          <div className="mb-2">
                                            <p>
                                              {item?.componentLabel}：
                                              <span>
                                                {showComponetValue(item)}
                                              </span>
                                            </p>
                                          </div>
                                        )}
                                      </Col>
                                    ))}
                                  {detailItem?.coFormView?.pcViewComponentList
                                    ?.filter(
                                      (item: any) =>
                                        item.componentType ===
                                        "custom_detailedTable"
                                    )
                                    ?.map((item: any) => (
                                      <Col
                                        span={
                                          item?.componentSetting?.span ?? 24
                                        }
                                        key={item?.componentId}
                                      >
                                        <AppplictionComponent
                                          type={item?.componentType}
                                          component={item}
                                          name={
                                            selectedFormView?.pcViewComponentMappingFieldInfoList?.find(
                                              (field: any) =>
                                                field.componentId ===
                                                item.componentId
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
                      </Content>
                    </Layout>
                  </>
                ) : (
                  <Empty />
                )}
              </Layout>
            </div>
          </div>
        )}
      </>
    );
  };
  return (
    <div className="h-full w-full">
      <Modal
        wrapClassName="zenova-modal"
        title={!isMobile && header()}
        open={true}
        getContainer={() => document.getElementById("modal-container")}
        centered
        {...props}
        destroyOnHidden={true}
        maskClosable={false}
        footer={null}
        mask={false}
        width={fullScreen ? "100vw" : "95%"}
        styles={
          fullScreen && {
            content: {
              height: "100vh",
              width: "100%",
              borderRadius: 0,
              maxWidth: "100vw",
            },
            header: {
              borderRadius: 0,
              position: "relative",
            },
            body: {
              height: "100%",
              borderRadius: 0,
              maxWidth: "100%",
            },
            wrapper: {
              zIndex: 1003,
            },
          }
        }
        closable={false}
        fullScreen
      >
        {Application()}
      </Modal>
    </div>
  );
};
export default Dialog;
