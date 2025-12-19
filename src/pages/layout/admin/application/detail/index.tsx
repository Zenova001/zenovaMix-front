import { applicationApi } from "@/api/methods/application";
import objectApi from "@/api/methods/object";
import CustomEmpty from "@/components/Empty";
import MyIcon from "@/components/MyIcon";
import { getParentKey } from "@/utils/filter";
import setTitle from "@/utils/title";
import {
  DeleteOutlined,
  EllipsisOutlined,
  FileAddOutlined,
} from "@ant-design/icons";
import {
  ModalForm,
  PageContainer,
  ProForm,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormUploadDragger,
} from "@ant-design/pro-components";
import { useLocation, useModel } from "@umijs/max";
import {
  Button,
  Dropdown,
  Empty,
  Input,
  Layout,
  Tree,
  TreeDataNode,
} from "antd";
import { useCallback, useEffect, useRef, useState } from "react";
import BasicInfo from "./compoents/basicInfo";
import DataTable from "./compoents/data";
import Mechanism from "./compoents/mechanism";
import Permission from "./compoents/permission";
import Relationship from "./compoents/relationship";
import "./index.less";
const { DirectoryTree } = Tree;
const { Content, Sider, Header } = Layout;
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
const ApplicationDetailPage = () => {
  // 选中的表单数据
  const [selectedForm, setSelectedForm]: any = useState<GithubIssueItem[]>();
  const { initialState } = useModel("@@initialState");
  const { search } = useLocation();
  const appId = new URLSearchParams(search).get("appId");
  // 获取应用详情
  const [appInfo, setAppInfo]: any = useState<GithubIssueItem>();
  const actionRef: any = useRef<any>(null);
  // 设置展开IDs
  const [expandedKeys, setExpandedKeys]: any = useState<React.Key[]>([]);
  // 目录树
  const [treeData, setTreeData]: any = useState<GithubIssueItem[]>([]);
  // 目录树点击事件
  const onTreeNodeClick = useCallback(
    (node: any) => {
      setSelectedForm(node);
      actionRef.current?.reload();
    },
    [selectedForm]
  );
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
        children: restNode.children ? restNode.children.map(transformNode) : [],
      };
    };
    // 对原始数据数组的每个节点执行转换
    return rawData.map(transformNode);
  };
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

  const dataList: { key: React.Key; title: string }[] = [];
  const generateList = useCallback((data: TreeDataNode[]) => {
    for (let i = 0; i < data.length; i++) {
      const node = data[i];
      const { key, title } = node;
      dataList.push({ key, title: title as string });
      if (node.children) {
        generateList(node.children);
      }
    }
  }, []);
  generateList(treeData);
  // 过滤树形数据
  const handleSearch = useCallback((value: string) => {
    const newExpandedKeys = dataList
      .map((item: any) => {
        if (item.title.includes(value)) {
          return getParentKey(item.key, treeData);
        }
        return null;
      })
      .filter(
        (item, i, self): item is React.Key =>
          !!(item && self.indexOf(item) === i)
      );
    setExpandedKeys(newExpandedKeys);
  }, []);
  useEffect(() => {
    getAppInfo();
  }, [appId]);
  useEffect(() => {
    setTitle(
      `${initialState?.currentUser?.userName || ""} - ${
        appInfo?.appModuleName || "应用详情"
      }`
    );
  }, [initialState?.currentUser]);
  const onExpand = useCallback((newExpandedKeys: React.Key[]) => {
    setExpandedKeys(newExpandedKeys);
  }, []);
  return (
    <>
      <div className="flex flex-col h-full app-detail-container">
        <Header
          style={{
            backgroundColor: "transparent",
          }}
          className="px-4 py-2 grid grid-cols-6 items-center"
        >
          <h1 className="text-xl flex items-center gap-2">
            <img
              src={
                "https://iconfont.alicdn.com/p/illus/preview_image/oqJqoaLrXBXx/fd73a23b-573c-4ac5-ad04-1f038c5216fa.png"
              }
              alt={appInfo?.appModuleName}
              className="w-8 h-8 rounded-md"
            />
            {appInfo?.appModuleName}
          </h1>
          <div className="col-span-5">
            <ModalForm<{
              name: string;
              company: string;
            }>
              title="新建对象"
              trigger={
                <Button type="text" color="blue">
                  <FileAddOutlined />
                  新增对象
                </Button>
              }
              autoFocusFirstInput
              modalProps={{
                maskClosable: false,
                closable: false,
                destroyOnClose: true,
                onCancel: () => {},
              }}
              submitTimeout={2000}
              onFinish={async (values) => {
                const newObj = {
                  coFormView: {
                    tenantId: "",
                    id: "",
                    creator: {},
                    modifier: {},
                    createTime: "",
                    updateTime: "",
                    coFormViewName: "视图1",
                    status: "DRAFT",
                    description: "",
                    customObjectId: "",
                    pcViewComponentList: [],
                    mobileViewComponentList: [],
                    pcViewComponentMappingFieldInfoList: [],
                    mobileViewComponentMappingFieldInfoList: [],
                    extendConfig: {},
                    currentViewVersion: "",
                    coFormViewVersionList: [],
                    coFormViewLogList: [],
                  },
                  coFormViewVersion: "1.0.0",
                  formViewRelatedObject: {
                    ...values,
                    status: "ENABLED",
                  },
                  formViewRelatedCtFieldList: [],
                  formViewRelatedCtIndexList: [],
                };
                const res = await objectApi.addObject(newObj);
                console.log(res);
              }}
            >
              <ProForm.Group>
                <ProFormText
                  width="md"
                  name="objectName"
                  label="表单对象名称"
                  placeholder="请输入表单对象"
                />
                <ProFormSelect
                  options={[
                    {
                      label: "BUSINESS",
                      value: "BUSINESS",
                    },
                  ]}
                  width="md"
                  name="objectType"
                  label="对象类型"
                  placeholder="请选择对象类型"
                />
              </ProForm.Group>
              <ProForm.Group>
                <ProFormText
                  width="md"
                  name="tableName"
                  label="表名"
                  placeholder="请输入表名"
                />
              </ProForm.Group>
              <ProFormUploadDragger name="icon" label="请上传表单图标" />
              <ProFormTextArea
                name="objectComment"
                label="表单对象描述"
                placeholder="请输入表单对象描述"
              />
            </ModalForm>
          </div>
        </Header>
        <Layout
          style={{ flex: "1 1 auto", minHeight: "auto", overflow: "hidden" }}
        >
          <Sider
            width="18%"
            style={{
              backgroundColor: "transparent",
              padding: "4px",
              flex: "1 1 auto",
              borderRight: "1px solid rgba(253, 253, 253, 0.12)",
            }}
          >
            {/* 搜索框 */}
            <div className="bg-white p-1 h-full rounded-md border border-opacity-10">
              <div className="mb-2">
                <Input.Search
                  name="search"
                  placeholder="请输入表单/分组名称"
                  enterButton
                  onSearch={handleSearch}
                />
              </div>
              {treeData.length ? (
                <DirectoryTree
                  icon={null}
                  showLine
                  defaultSelectedKeys={[selectedForm?.id]}
                  expandedKeys={expandedKeys}
                  fieldNames={{
                    title: "formName",
                    key: "id",
                    children: "children",
                  }}
                  onExpand={onExpand}
                  titleRender={(node: any) => {
                    if (node.isGroup) {
                      return (
                        <div className="flex items-center gap-2">
                          <MyIcon iconName="nova-Group" />
                          {node?.formName}
                        </div>
                      );
                    }
                    return (
                      <div
                        className="flex items-center justify-between"
                        onClick={() => onTreeNodeClick(node)}
                      >
                        <div className="flex items-center gap-2">
                          <MyIcon iconName="nova-gform" />
                          {node?.formName}
                        </div>
                        <Dropdown
                          menu={{
                            items: [
                              {
                                label: (
                                  <div className="flex items-center gap-2 text-red-500">
                                    <DeleteOutlined />
                                    删除对象
                                  </div>
                                ),
                                key: "delete",
                              },
                            ],
                          }}
                          placement="bottom"
                          arrow={true}
                          trigger={["click"]}
                        >
                          <EllipsisOutlined />
                        </Dropdown>
                      </div>
                    );
                  }}
                  draggable
                  treeData={treeData}
                />
              ) : (
                <Empty />
              )}
            </div>
          </Sider>
          <Layout
            style={{ flex: "1 1 auto", minHeight: "auto", overflow: "hidden" }}
          >
            <Content className="h-full">
              {selectedForm ? (
                <PageContainer
                  tabList={[
                    {
                      tab: "基本信息",
                      key: "basic-info",
                      children: <BasicInfo />,
                    },
                    {
                      tab: "机制",
                      key: "mechanism",
                      children: <Mechanism />,
                    },
                    {
                      tab: "业务关系",
                      key: "relationship",
                      children: (
                        <Relationship
                          currentApp={appInfo}
                          selectedForm={selectedForm}
                        />
                      ),
                    },
                    {
                      tab: "权限",
                      key: "permission",
                      children: <Permission />,
                    },
                    {
                      tab: "表单数据",
                      key: "data",
                      children: <DataTable selectedForm={selectedForm} />,
                    },
                  ]}
                  footer={[]}
                  fixedHeader
                  tabProps={{ type: "card" }}
                  key={selectedForm?.id}
                />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <CustomEmpty
                    description={"暂无对象"}
                    image="contentEmpty"
                    size={200}
                  />
                </div>
              )}
            </Content>
          </Layout>
        </Layout>
      </div>
    </>
  );
};
export default ApplicationDetailPage;
