import { applicationApi } from "@/api/methods/application";
import MyIcon from "@/components/MyIcon";
import DynamicComponent from "@/pages/layout/admin/formDesign/components/DynamicComponent";
import type { ActionType } from "@ant-design/pro-components";
import { ProTable } from "@ant-design/pro-components";
import { history, useLocation, useParams } from "@umijs/max";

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
import { NavBar, SideBar, Tabs } from "antd-mobile";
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
  const { search } = useLocation();
  const appId = new URLSearchParams(search).get("appId");
  const actionRef = useRef<ActionType>(null);
  useEffect(() => {
    window.addEventListener("resize", () => {
      setFullScreen(window.innerWidth < 768);
    });
    return () => {
      window.removeEventListener("resize", () => {
        setFullScreen(window.innerWidth < 768);
      });
    };
  }, []);
  // 获取应用详情
  const [appInfo, setAppInfo]: any = useState<GithubIssueItem>();
  // 目录树
  const [treeData, setTreeData]: any = useState<GithubIssueItem[]>([]);
  // 表单数据
  const [formDataList, setFormDataList]: any = useState<GithubIssueItem[]>([]);
  // 选中的表单数据
  const [selectedForm, setSelectedForm]: any = useState<GithubIssueItem[]>();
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
      if (res.data?.objectGroupInfo[0].children?.length) {
        setSelectedForm(res.data?.objectGroupInfo[0].children[0]);
      } else {
        setSelectedForm(res.data?.objectGroupInfo[0]);
      }
    };

    const [hoveredDataId, setHoveredDataId] = useState<string | null>(null);
    const [clickedDataId, setClickedDataId] = useState<string | null>(null);
    const editDataRef = useRef(null);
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
                  ref={editDataRef}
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

    return (
      <div className="h-full w-full overflow-y-auto overflow-x-hidden">
        <ConfigProvider theme={themeConfig}>
          <div className="md:block hidden">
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
          <div className="md:hidden block bg-white h-full">
            <NavBar>{appInfo?.appModuleName ?? ""}</NavBar>
            <Tabs>
              <Tabs.Tab title="待办" key="todo">
                待办
              </Tabs.Tab>
              <Tabs.Tab title="待阅" key="toread">
                待阅
              </Tabs.Tab>
              <Tabs.Tab title="已办" key="do">
                已办
              </Tabs.Tab>
              <Tabs.Tab title="已阅" key="read">
                已办
              </Tabs.Tab>
              <Tabs.Tab title="查看数据" key="data">
                <div className="flex w-full h-full">
                  <SideBar>
                    {treeData.map((item: any) => (
                      <SideBar.Item key={item.id} title={item.formName} />
                    ))}
                  </SideBar>
                  <div className="flex-1">
                    {treeData.map((item: any) => (
                      <div key={item.id} className="w-full">
                        {item.children?.map((child: any) => (
                          <div key={child.id}>
                            <h2 id={`anchor-${child.id}`}>{child.formName}</h2>
                            {child.text}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </Tabs.Tab>
            </Tabs>
          </div>
        </ConfigProvider>
      </div>
    );
  };
  return (
    <div className="h-full w-full">
      <Modal
        wrapClassName="zenova-modal"
        title={header()}
        open={true}
        centered
        {...props}
        destroyOnHidden={true}
        maskClosable={false}
        footer={null}
        mask={false}
        width={fullScreen ? "100vw" : 1500}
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
