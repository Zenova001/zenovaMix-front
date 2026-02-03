import { applicationApi } from "@/api/methods/application";
import objectApi from "@/api/methods/object";
import CustomEmpty from "@/components/Empty";
import MyIcon from "@/components/MyIcon";
import { getParentKey } from "@/utils/filter";
import generateCbiStr from "@/utils/obj";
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
  message,
  Modal,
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

  const { initialState } = useModel("@@initialState");
  const {
    objectList,
    setObjectList,
    selectedObject,
    setSelectedObject,
    loading,
    setLoading,
  } = useModel("object");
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
      getObjectInfo(node.id);
      actionRef.current?.reload();
    },
    [selectedObject]
  );
  // 根据ID获取表单信息
  const getObjectInfo = async (id: string) => {
    const res: any = await objectApi.getObjectById({
      coId: id,
      body: ["CoFormView", "CustomTable"],
    });
    if (res.code === "200") {
      setSelectedObject(res?.data);
    }
  };
  // 递归处理树形结构，转换为 DirectoryTree 组件需要的格式
  const formatTreeData = (rawData = []) => {
    // 递归处理（支持未来可能出现的子节点 children）
    const transformNode = (node: any) => {
      // 1. 过滤掉 icon 字段，保留其他需要的字段（如 id, formName, isGroup, hover, children）
      const { icon, ...restNode } = node;
      return {
        title: restNode?.objectName, // 显示文本
        key: restNode.id, // 唯一标识
        ...restNode, // 透传其他字段（isGroup, hover, children 等）
        children: restNode.children ? restNode.children.map(transformNode) : [],
      };
    };
    // 对原始数据数组的每个节点执行转换
    return rawData.map(transformNode);
  };
  const getAppInfo = async () => {
    const res: any = await applicationApi.getApplicationInfoById({
      id: appId,
    });

    setAppInfo(res.data.objInfo);
    setTreeData(
      formatTreeData(
        res.data?.objInfo?.customObjectCategoryTree ||
          res.data?.objInfo?.customObjectList ||
          []
      )
    );
    getObjectInfo(res.data?.objInfo.customObjectList[0].id);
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
        appInfo?.applicationName || "应用详情"
      }`
    );
  }, [appInfo]);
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
              alt={appInfo?.applicationName}
              className="w-8 h-8 rounded-md"
            />
            {appInfo?.applicationName}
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
                destroyOnHidden: true,
                onCancel: () => {},
              }}
              submitTimeout={2000}
              onFinish={async (values) => {
                const newObj = {
                  ...values,
                  coApplicationId: appId,
                };
                const res: any = await objectApi.addObjectToApplication(newObj);
                if (res.code === "200") {
                  message.success(res.msg || "新增成功");
                  getAppInfo();
                  return true;
                } else {
                  message.error(res.msg || "新增失败");
                  return false;
                }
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
                  initialValue={generateCbiStr()}
                  tooltip="表名只能包含字母和下划线，且不能以下划线开头，例如:cbi_user，系统已经自动生成"
                />
              </ProForm.Group>
              <ProFormUploadDragger
                name="icon"
                label="请上传表单图标"
                action="/file/api/restful/file/attachmentInfo/saveSameOriginAttachmentInfos"
                accept="image/*"
                onChange={(event) => {
                  console.log("上传图标", event);
                }}
              />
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
              {treeData?.length && selectedObject?.id ? (
                <DirectoryTree
                  icon={null}
                  showLine
                  defaultSelectedKeys={[selectedObject?.id]}
                  expandedKeys={expandedKeys}
                  fieldNames={{
                    title: "objectName",
                    key: "id",
                    children: "children",
                  }}
                  onExpand={onExpand}
                  titleRender={(node: any) => {
                    if (node.isGroup) {
                      return (
                        <div className="flex items-center gap-2">
                          <MyIcon iconName="nova-Group" />
                          {node?.objectName}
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
                          {node?.objectName}
                        </div>
                        <Dropdown
                          menu={{
                            items: [
                              {
                                label: (
                                  <div className="flex items-center gap-2 text-red-500">
                                    <DeleteOutlined />
                                    移除对象
                                  </div>
                                ),
                                key: "delete",
                                onClick: async () => {
                                  Modal.confirm({
                                    title: "确认从应用中移除对象吗？",
                                    okText: "确认",
                                    okType: "danger",
                                    onOk: async () => {
                                      const res: any =
                                        await objectApi.removeObjectFromApplication(
                                          {
                                            customObjectDTO: {
                                              ...node,
                                            },
                                            applicationId: appId,
                                          }
                                        );
                                      if (res.code === "200") {
                                        message.success(res.msg || "移除成功");
                                        getAppInfo();
                                        return true;
                                      } else {
                                        message.error(res.msg || "移除失败");
                                        return false;
                                      }
                                    },
                                  });
                                },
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
              {selectedObject?.id ? (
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
                      children: <Relationship />,
                    },
                    {
                      tab: "权限",
                      key: "permission",
                      children: <Permission />,
                    },
                    {
                      tab: "表单数据",
                      key: "data",
                      children: <DataTable />,
                    },
                  ]}
                  footer={[]}
                  fixedHeader
                  tabProps={{ type: "card" }}
                  key={selectedObject?.id}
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
