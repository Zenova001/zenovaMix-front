import { applicationApi } from "@/api/methods/application";
import DynamicComponent from "@/components/DynamicComponent/design";
import MyIcon from "@/components/MyIcon";
import { getParentKey } from "@/utils/filter";
import { ProTable } from "@ant-design/pro-components";
import { useLocation, useParams } from "@umijs/max";
import { Button, Input, Layout, Tree, TreeDataNode } from "antd";
import { useCallback, useEffect, useRef, useState } from "react";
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
  const { search } = useLocation();
  const params = useParams();
  const appId = new URLSearchParams(search).get("appId");
  // 获取应用详情
  const [appInfo, setAppInfo]: any = useState<GithubIssueItem>();
  const actionRef: any = useRef<any>(null);
  // 设置展开IDs
  const [expandedKeys, setExpandedKeys]: any = useState<React.Key[]>([]);
  // 目录树
  const [treeData, setTreeData]: any = useState<GithubIssueItem[]>([]);
  const [sideBarKey, setSideBarKey] = useState<string | null>(null);
  const [hoveredDataId, setHoveredDataId] = useState<string | null>(null);
  const [clickedDataId, setClickedDataId] = useState<string | null>(null);
  const [total, setTotal]: any = useState<number>(0);
  // 目录树点击事件
  const onTreeNodeClick = useCallback((node: any) => {
    setSelectedForm(node);
    actionRef.current?.reload();
  }, []);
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
    setSideBarKey(res.data?.objectGroupInfo[0]?.id || "");
    if (res.data?.objectGroupInfo[0].children?.length) {
      setSelectedForm(res.data?.objectGroupInfo[0].children[0]);
    } else {
      setSelectedForm(res.data?.objectGroupInfo[0]);
    }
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
  const getFormDataList = async (sendData: any) => {
    // 点击目录树节点，获取表单数据
    const res: any = await applicationApi.getFormData(sendData);
    setTotal(res?.total || 0);
    return res;
  };
  const dataList: { key: React.Key; title: string }[] = [];
  const generateList = (data: TreeDataNode[]) => {
    for (let i = 0; i < data.length; i++) {
      const node = data[i];
      const { key, title } = node;
      dataList.push({ key, title: title as string });
      if (node.children) {
        generateList(node.children);
      }
    }
  };
  generateList(treeData);
  // 过滤树形数据
  const handleSearch = (value: string) => {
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
  };
  useEffect(() => {
    getAppInfo();
  }, [appId]);
  const onExpand = (newExpandedKeys: React.Key[]) => {
    setExpandedKeys(newExpandedKeys);
  };
  return (
    <>
      <div className="flex flex-col h-full overflow-hidden">
        <Header
          style={{
            backgroundColor: "transparent",
          }}
          className="pl-4 py-2 flex items-center justify-between"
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
            <div className="bg-white p-1 h-full">
              <div className="mb-2">
                <Input.Search
                  name="search"
                  placeholder="请输入表单/分组名称"
                  enterButton
                  onSearch={handleSearch}
                />
              </div>
              {selectedForm?.id && (
                <DirectoryTree
                  icon={null}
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
                  className="h-full"
                  draggable
                  treeData={treeData}
                />
              )}
            </div>
          </Sider>
          <Layout
            style={{ flex: "1 1 auto", minHeight: "auto", overflow: "hidden" }}
          >
            <Content
              style={{ padding: "4px", overflow: "auto" }}
              className="h-full"
            >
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
                      page: params?.current,
                      size: params?.pageSize,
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
    </>
  );
};
export default ApplicationDetailPage;
