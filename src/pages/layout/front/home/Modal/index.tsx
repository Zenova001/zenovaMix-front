import { applicationApi } from "@/api/methods/application";
import DynamicComponent from "@/components/DynamicComponent/application";
import MyIcon from "@/components/MyIcon";
import { decryptUserInfo } from "@/utils/decrypt";
import {
  CloseOutlined,
  DeleteOutlined,
  DoubleLeftOutlined,
  EditOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import type { ActionType } from "@ant-design/pro-components";
import { ProTable } from "@ant-design/pro-components";
import {
  history,
  Navigate,
  useLocation,
  useModel,
  useParams,
} from "@umijs/max";
import { Button, Col, Drawer, Layout, Modal, Row, Space, Tree } from "antd";
import { Form as MobileForm, Toast as MobileToast } from "antd-mobile";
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
  const actionRef = useRef<ActionType>(null);
  // 获取应用详情
  const [appInfo, setAppInfo]: any = useState<GithubIssueItem>();
  // 目录树
  const [treeData, setTreeData]: any = useState<GithubIssueItem[]>([]);
  // 选中表单
  const [selectFormInfo, setSelectFormInfo]: any = useState("");
  // 选中的表单数据
  const [selectedForm, setSelectedForm]: any = useState<GithubIssueItem[]>();
  // 移动端表单数据
  const [mobileFormDataList, setMobileFormDataList]: any = useState<
    GithubIssueItem[]
  >([]);
  // 移动端分页
  const [mobilePage, setMobilePage]: any = useState(1);
  // 活动面板
  const [actionVisible, setActionVisible]: any = useState(false);
  // total 总数
  const [total, setTotal]: any = useState(0);
  // 详情/新增
  const [actionType, setActionType]: any = useState<"detail" | "add">("detail");
  // 获取表单数据
  const getFormData = async (params: any) => {
    const res = await getFormDataList({
      page: mobilePage,
      size: 10,
      tableName: params.tableName,
      filterConditionList: params.filterConditionList,
    });
    setMobileFormDataList(res.list);
  };
  // 用户信息
  const userInfo = decryptUserInfo();
  const getFormDataList = async (sendData: any) => {
    // 点击目录树节点，获取表单数据
    const res: any = await applicationApi.getFormData(sendData);
    setTotal(res?.total || 0);
    return res;
  };
  // 目录树点击事件
  const onTreeNodeClick = (node: any) => {
    setSelectedForm(node);
    actionRef.current?.reload();
  };
  const header = () => {
    return (
      <div>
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
              {appInfo?.appModuleName || ""}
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
  };
  // app应用界面
  const Application = () => {
    const getAppInfo = async () => {
      if (!appId) return;
      const res: any = await applicationApi.getApp({
        appModuleId: appId,
      });
      setAppInfo(res.data);
      setTreeData(formatTreeData(res.data?.objectGroupInfo || []));
      setSideBarKey(res.data?.objectGroupInfo[0]?.id || "");
      if (res.data?.objectGroupInfo[0].children?.length) {
        setSelectedForm(res.data?.objectGroupInfo[0].children[0]);
      } else {
        setSelectedForm(res.data?.objectGroupInfo[0]);
      }
    };
    const [hoveredDataId, setHoveredDataId] = useState<string | null>(null);
    const [clickedDataId, setClickedDataId] = useState<string | null>(null);
    const swiperRef: any = useRef(null);
    const scrollRef: any = useRef(null);
    const [sideBarKey, setSideBarKey] = useState<string | null>(null);
    const [formLayout, setFormLayout]: any = useState([]);
    const [editForm] = MobileForm.useForm();
    // 选中的卡片数据
    const [selectedData, setSelectedData]: any = useState("");
    // 表单字段以及组件信息
    const [formFieldAndComponent, setFormFieldAndComponent]: any = useState({});
    // 搜索框
    const [searchText, setSearchText]: any = useState("");
    // 过滤条件
    const [filterConditionList, setFilterConditionList]: any = useState([]);
    // 加载状态
    const [loading, setLoading]: any = useState(false);
    // 操作key
    const [activeKey, setActiveKey] = useState<string | null>(null);
    // 过滤弹窗Ref
    const filterDropdownRef: any = useRef(null);

    // 详情弹窗
    const [detailItem, setDetailItem] = useState<any>(null);
    useEffect(() => {
      getAppInfo();
    }, [appId]);
    // const themeConfig = {
    //   algorithm: [theme.compactAlgorithm, theme.darkAlgorithm],
    // };
    // 处理表格列
    const handleColumns = (formFields: any) => {
      return (
        formFields?.map((item: any) => ({
          title: item.fieldShowName,
          dataIndex: item.fieldName,
          key: item.id,
          disable: item.isDisabled,
          width: 200,
          minWidth: 200,
          render: (_: any, record: any) => (
            <div
              className="w-full h-full justify-between items-center flex"
              onMouseEnter={() => setHoveredDataId(item.id + record.id)}
              onMouseLeave={() => setHoveredDataId(null)}
            >
              {item.id + record.id === clickedDataId ? (
                <DynamicComponent
                  type={item.componentType}
                  {...JSON.parse(item.componentInfo)}
                  value={record[item.fieldName]}
                  label={false}
                  onBlur={() => setClickedDataId(null)}
                />
              ) : (
                record[item.fieldName]
              )}
              {item.id + record.id === hoveredDataId && (
                <div
                  className="cursor-pointer"
                  onClick={() => {
                    setClickedDataId(item.id + record.id);
                  }}
                >
                  <MyIcon iconName="nova-bianji" color="#fff" />
                </div>
              )}
            </div>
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
          title: restNode.formName, // 显示文本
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
    // 获取表单布局信息
    const getFormLayout = async (formId: string) => {
      const res: any = await applicationApi.getFormLayout({
        relatedFormId: formId,
      });
      setFormLayout(res?.data ?? []);
    };
    // 获取表单字段以及组件信息
    const getFormFieldAndComponent = async (params?: any) => {
      const res: any = await applicationApi.getFormFieldAndComponent(params);
      setFormFieldAndComponent(res.formFiledData ?? {});
    };
    // 活动面板触发
    const handleAction = async (action: any) => {
      setActiveKey(action.key);
      if (action.key === "edit" || action.key === "view") {
        getFormFieldAndComponent({
          id: selectedData?.id || "",
          formFiledDataTableName: selectFormInfo?.formFieldDataTable || "",
          formLayoutDataTableName: selectFormInfo?.formLayoutDataTable || "",
        });
        setActionVisible(false);
        swiperRef.current?.swipeTo(3);
      }
    };
    const handleAddBtn = () => {
      getFormLayout(selectFormInfo?.id || "");
      swiperRef.current?.swipeTo(2);
    };
    // 当数据变化时更新表单值
    useEffect(() => {
      if (selectedData?.id && formFieldAndComponent?.obj_aev_layout) {
        const layout = JSON.parse(formFieldAndComponent.obj_aev_layout);
        const values = Object.fromEntries(
          layout.allFormComponentInfo?.map((comp: any) => [
            comp.fieldInfo?.coreFieldName,
            comp.value ?? "",
          ])
        );
        editForm.setFieldsValue(values);
      }
    }, [selectedData?.id, formFieldAndComponent?.obj_aev_layout, editForm]);
    // 自定义右侧
    const right = (
      <div className="flex items-center gap-4 justify-end">
        <div>
          <MyIcon iconName="nova-fenxiang1" color="#333" size={18} />
        </div>
        <div>
          <MyIcon iconName="nova-more" color="#333" size={24} />
        </div>
      </div>
    );
    // 处理提交
    const handleSubmit = async () => {
      const values = editForm.getFieldsValue();
      const submitParams = {
        customObjectData: {
          data_name: selectedData?.data_name || "",
          creater: JSON.stringify({
            hrupId: `${userInfo.id}$user#`,
            hrupName: userInfo.userName,
          }),
          modified_by: JSON.stringify({
            hrupId: `${userInfo.id}$user#`,
            hrupName: userInfo.userName,
          }),
          status: 1,
          obj_aev_layout: formFieldAndComponent.obj_aev_layout || "",
          obj_aev_layout_id: formFieldAndComponent.obj_aev_layout_id,
          ...values,
        },
        operator: {
          hrupId: `${userInfo.id}$user#`,
          hrupName: userInfo.userName,
        },
        tableName: selectFormInfo?.formFieldDataTable || "",
        excludeAppId: null,
        noUpdateColumnName: ["id"],
        caId: selectFormInfo?.id || "",
        filterConditionList: [
          {
            condition: "=",
            field: "id",
            logicalConnectionWord: "AND",
            value: selectedData?.id || "",
          },
        ],
      };
      const res: any = await applicationApi.saveFormData(submitParams);
      if (res.code !== "200") {
        MobileToast.show({
          icon: "fail",
          content: res.msg || "保存失败",
        });
        return;
      }
      MobileToast.show({
        icon: "success",
        content: "保存成功",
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
            <div className="h-full">
              <Layout style={{ height: "100%", minHeight: "auto" }}>
                <Sider
                  width="18%"
                  style={{
                    backgroundColor: "transparent",
                    padding: "4px",
                    borderRight: "1px solid rgba(253, 253, 253, 0.12)",
                  }}
                >
                  {selectedForm?.id && (
                    <DirectoryTree
                      showLine
                      icon={null}
                      defaultSelectedKeys={[selectedForm?.id]}
                      fieldNames={{
                        title: "formName",
                        key: "id",
                        children: "children",
                      }}
                      titleRender={(node: any) => {
                        if (node.isGroup) {
                          return (
                            <div className="flex items-center gap-2">
                              <MyIcon iconName="nova-Group" />
                              {node.formName}
                            </div>
                          );
                        }
                        return (
                          <div
                            className="flex items-center gap-2"
                            onClick={() => onTreeNodeClick(node)}
                          >
                            <MyIcon iconName="nova-gform" />
                            {node.formName}
                          </div>
                        );
                      }}
                      draggable
                      defaultExpandAll
                      treeData={treeData}
                    />
                  )}
                </Sider>
                <Layout>
                  <Content style={{ padding: "4px" }}>
                    {selectedForm && (
                      <ProTable<GithubIssueItem>
                        tableClassName="app-data-table"
                        columns={handleColumns(
                          selectedForm?.customFormFieldList || []
                        )}
                        actionRef={actionRef}
                        cardBordered
                        request={async (params: any, sort, filter) => {
                          // 处理默认过滤条件：如果 filter 为空，则使用初始值
                          const finalFilter = [
                            {
                              condition: "=",
                              field: "1",
                              logicalConnectionWord: "AND",
                              value: "1",
                            },
                          ];
                          const msg: any = await getFormDataList({
                            page: params.current,
                            size: params.pageSize,
                            tableName: selectedForm?.formFieldDataTable,
                            filterConditionList: finalFilter,
                          });
                          return {
                            data: msg.list,
                            success: true,
                            total: msg.total,
                          };
                        }}
                        scroll={{ x: 200 * 5, y: `calc(100vh - 400px)` }}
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
                        headerTitle={selectedForm?.formName || "高级表格"}
                        toolBarRender={() => [
                          <Button
                            key="button"
                            type="primary"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDetailItem({});
                              setActionType("add");
                            }}
                          >
                            新建
                          </Button>,
                        ]}
                        onRow={(record) => ({
                          onClick: () => {
                            setDetailItem(record);
                            setActionType("detail");
                          },
                        })}
                      />
                    )}
                    <Drawer
                      title={
                        <div className="flex justify-between items-center">
                          <h3>
                            {detailItem?.data_name ??
                              `${selectedForm?.title}新增`}
                          </h3>
                          <Space>
                            {(actionType === "add" ||
                              actionType === "edit") && (
                              <Button
                                type="primary"
                                size="small"
                                onClick={() => {
                                  console.log(selectedForm);
                                }}
                              >
                                <SaveOutlined />
                                保存
                              </Button>
                            )}
                            {(actionType === "detail" ||
                              actionType === "edit") && (
                              <>
                                <Button danger size="small" variant="filled">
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
                                      console.log(selectedForm);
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
                                      console.log(selectedForm);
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
                              onClick={() => setDetailItem(null)}
                            >
                              <CloseOutlined />
                              关闭
                            </Button>
                          </Space>
                        </div>
                      }
                      onClose={() => setDetailItem(null)}
                      getContainer={false}
                      maskClosable={false}
                      closable={false}
                      open={detailItem !== null}
                      width={"50%"}
                      destroyOnHidden
                    >
                      {JSON.stringify(selectedForm)}
                    </Drawer>
                  </Content>
                </Layout>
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
