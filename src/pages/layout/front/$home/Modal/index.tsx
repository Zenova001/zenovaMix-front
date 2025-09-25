import { applicationApi } from "@/api/methods/application";
import MyIcon from "@/components/MyIcon";
import DynamicComponent from "@/pages/layout/admin/formDesign/components/DynamicComponent";
import type { ActionType } from "@ant-design/pro-components";
import { ProTable } from "@ant-design/pro-components";
import { history, useLocation, useModel, useParams } from "@umijs/max";
import {
  Button,
  Col,
  ConfigProvider,
  Layout,
  Modal,
  Row,
  theme,
  Tree,
} from "antd";
import {
  Card,
  Empty,
  Grid,
  Button as MobileButton,
  Form as MobileForm,
  NavBar,
  SideBar,
  Swiper,
  TreeSelect,
} from "antd-mobile";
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
  const getFormDataList = async (sendData: any) => {
    // 点击目录树节点，获取表单数据
    const res: any = await applicationApi.getFormData(sendData);
    return res;
  };
  // 目录树点击事件
  const onTreeNodeClick = (node: any) => {
    setSelectedForm(node);
    actionRef.current?.reload();
  };
  const header = () => {
    const params = useParams();
    return (
      <div>
        <Row>
          <Col span={8}>
            {/* 头部左侧 */}
            <div className="flex items-center gap-4 ">
              <div
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => history.push(`/home/${params.uiType}`)}
              >
                <MyIcon iconName="nova-fanhui" color="#fff" />
                <span className="text-white text-xs">返回</span>
              </div>
              <div
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => history.push(`/home/${params.uiType}`)}
              >
                <MyIcon iconName="nova-shouye" color="#fff" />
                <span className="text-white text-xs">桌面</span>
              </div>
            </div>
          </Col>
          <Col span={8}>
            <p className="text-center text-white text-xs">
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
                <MyIcon iconName="nova-zuixiaohua1" color="#fff" size={14} />
              </div>
              <div
                className="md:flex items-center gap-1 cursor-pointer hidden"
                onClick={() => setFullScreen(!fullScreen)}
              >
                {fullScreen ? (
                  <MyIcon iconName="nova-zuidahua" color="#fff" size={14} />
                ) : (
                  <MyIcon
                    iconName="nova-chuangkouzuidahua"
                    color="#fff"
                    size={14}
                  />
                )}
              </div>
              <div className="flex items-center gap-1 cursor-pointer">
                <MyIcon
                  iconName="nova-guanbi"
                  color="#fff"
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
  const application = () => {
    const getAppInfo = async () => {
      if (!appId) return;
      const res: any = await applicationApi.getApp({
        appModuleId: appId,
      });
      setAppInfo(res.data);
      setTreeData(formatTreeData(res.data?.objectGroupInfo || []));
      setActiveKey(res.data?.objectGroupInfo[0]?.id || "");
      if (res.data?.objectGroupInfo[0].children?.length) {
        setSelectedForm(res.data?.objectGroupInfo[0].children[0]);
      } else {
        setSelectedForm(res.data?.objectGroupInfo[0]);
      }
    };
    const [hoveredDataId, setHoveredDataId] = useState<string | null>(null);
    const [clickedDataId, setClickedDataId] = useState<string | null>(null);
    const swiperRef: any = useRef(null);
    const [activeKey, setActiveKey] = useState<string | null>(null);
    const [formLayout, setFormLayout]: any = useState([]);
    useEffect(() => {
      getAppInfo();
    }, [appId]);
    const themeConfig = {
      algorithm: [theme.compactAlgorithm, theme.darkAlgorithm],
    };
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
    const handleAddBtn = () => {
      getFormLayout(selectFormInfo?.id || "");
      swiperRef.current?.swipeTo(2);
    };
    return (
      <div className="h-full w-full overflow-y-auto overflow-x-hidden">
        {isMobile ? (
          <div className=" flex bg-white h-full flex-col overflow-hidden">
            <Swiper
              indicator={() => null}
              style={{ height: "100%" }}
              allowTouchMove={false}
              ref={swiperRef}
            >
              {/* 表单选择页 */}
              <Swiper.Item>
                <NavBar>{appInfo?.appModuleName ?? ""}</NavBar>
                <div className="flex flex-1">
                  <div>
                    <SideBar activeKey={activeKey} onChange={setActiveKey}>
                      {treeData.map((item: any) => (
                        <SideBar.Item key={item.id} title={item.formName} />
                      ))}
                    </SideBar>
                  </div>
                  <div className="w-full bg-white">
                    {treeData.map((item: any) => (
                      <div
                        key={item.id}
                        className={`block h-full overflow-auto ${
                          activeKey === item.id ? "block" : "hidden"
                        }`}
                      >
                        {item.children.length ? (
                          <TreeSelect
                            fieldNames={{
                              label: "formName",
                              value: "id",
                              children: "children",
                            }}
                            onChange={async (val: any, ext: any) => {
                              if (ext.options[0]?.children?.length === 0) {
                                swiperRef.current?.swipeTo(1);
                                setSelectFormInfo(ext.options[0]);
                                const res = await getFormDataList({
                                  page: 1,
                                  size: 10,
                                  tableName: ext.options[0].formFieldDataTable,
                                  filterConditionList: [
                                    {
                                      condition: "=",
                                      field: "1",
                                      logicalConnectionWord: "AND",
                                      value: "1",
                                    },
                                  ],
                                });
                                setMobileFormDataList(res.list);
                              }
                            }}
                            options={item.children}
                          />
                        ) : (
                          <Empty
                            style={{ padding: "64px 0" }}
                            imageStyle={{ width: 128 }}
                            description="暂无数据"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Swiper.Item>
              {/* 数据页 */}
              <Swiper.Item>
                <div className="h-full flex flex-col">
                  <NavBar onBack={() => swiperRef.current?.swipeTo(0)}>
                    {selectFormInfo?.formName ?? ""}
                  </NavBar>
                  {/* 数据列表 */}
                  <div className="p-2 flex-1 bg-gray-100 space-y-2 overflow-auto relative">
                    {mobileFormDataList?.length === 0 && (
                      <div>
                        <Empty
                          style={{ padding: "64px 0" }}
                          imageStyle={{ width: 128 }}
                          description="暂无数据"
                        />
                      </div>
                    )}
                    {mobileFormDataList?.map((data: any) => (
                      <Card title={data?.data_name ?? ""} key={data.id}>
                        <Grid columns={2} gap={8}>
                          {selectFormInfo?.customFormFieldList?.map(
                            (item: any) => (
                              <Grid.Item span={1} key={item.id}>
                                <div key={item.fieldName}>
                                  <span className="text-stone-800">
                                    {item?.fieldShowName ?? ""}：
                                  </span>
                                  <span className="text-black">
                                    {data[item?.fieldName ?? ""]}
                                  </span>
                                </div>
                              </Grid.Item>
                            )
                          )}
                        </Grid>
                      </Card>
                    ))}
                  </div>
                  <div className="sticky flex items-center justify-center bottom-0 p-2 bg-white">
                    <MobileButton block color="primary" onClick={handleAddBtn}>
                      新增
                    </MobileButton>
                  </div>
                </div>
              </Swiper.Item>
              {/* 新增页 */}
              <Swiper.Item>
                <div className="h-full flex flex-col">
                  <NavBar onBack={() => swiperRef.current?.swipeTo(1)}>
                    {selectFormInfo?.formName ?? ""}
                  </NavBar>
                  <div className="p-2 flex-1 bg-gray-100 space-y-2 overflow-auto relative">
                    {formLayout.length > 0 ? (
                      <MobileForm
                        name="mobileForm"
                        footer={
                          <MobileButton
                            block
                            type="submit"
                            color="primary"
                            size="large"
                          >
                            提交
                          </MobileButton>
                        }
                      >
                        {JSON.parse(
                          formLayout[0].layoutInfo
                        ).allFormComponentInfo?.map((component: any) => (
                          <MobileForm.Item
                            key={component.componentId}
                            name={component.componentId}
                            label={component?.label ?? ""}
                            rules={component?.rules || []}
                          >
                            <DynamicComponent
                              {...component.setting}
                              key={component.componentId}
                              type={component?.componentType ?? ""}
                              {...component}
                            />
                          </MobileForm.Item>
                        ))}
                      </MobileForm>
                    ) : null}
                  </div>
                </div>
              </Swiper.Item>
            </Swiper>
          </div>
        ) : (
          <ConfigProvider theme={themeConfig}>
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
                        scroll={{ x: 200 * 5 }}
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
                          <Button key="button" type="primary">
                            新建
                          </Button>,
                        ]}
                      />
                    )}
                  </Content>
                </Layout>
              </Layout>
            </div>
          </ConfigProvider>
        )}
      </div>
    );
  };
  return (
    <div className="h-full w-full">
      <Modal
        wrapClassName="zenova-modal"
        title={!isMobile && header()}
        open={true}
        centered
        {...props}
        destroyOnHidden={true}
        maskClosable={false}
        footer={null}
        mask={false}
        width={fullScreen ? "100vw" : 1500}
        styles={
          (fullScreen || isMobile) && {
            content: {
              height: "100vh",
              width: "100%",
              borderRadius: 0,
              maxWidth: "100vw",
            },
            header: {
              borderRadius: 0,
            },
            body: {
              height: "100%",
              borderRadius: 0,
              maxWidth: "100%",
            },
          }
        }
        closable={false}
        fullScreen
      >
        {application()}
      </Modal>
    </div>
  );
};
export default Dialog;
