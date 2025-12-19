import { HierarchyApi } from "@/api/methods/hierarchy";
import MyIcon from "@/components/MyIcon";
import { ProFormSelect } from "@ant-design/pro-components";
import {
  Avatar,
  Card,
  Input,
  Layout,
  Modal,
  Tag,
  Tooltip,
  Tree,
  TreeDataNode,
} from "antd";
import { useEffect, useMemo, useState } from "react";
import "./index.less";
const { Sider, Content } = Layout;
const { Search } = Input;
const defaultData: TreeDataNode[] = [];
const AddressBook = (props: any) => {
  const [visible, setVisible] = useState(false);
  const [hierarchyList, setHierarchyList]: any = useState([]);
  const [userList, setUserList]: any = useState([]);
  const [selectedUser, setSelectedUser]: any = useState(
    props.value?.map((item: any) => ({
      label: item.hrupName,
      value: item.hrupId,
    })) || []
  );

  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>(["111"]);
  const [searchValue, setSearchValue] = useState("");
  const [searchUserList, setSearchUserList]: any = useState([]);
  const [autoExpandParent, setAutoExpandParent] = useState(true);
  const [confirmSelect, setConfirmSelect] = useState(
    props.value?.map((item: any) => ({
      label: item.hrupName,
      value: item.hrupId,
    })) || []
  );
  // 处理树形结构
  const convertToTree = (data: any) => {
    const map: any = {};
    const tree: any = [];
    // 先将每个节点转换为树形节点并存储到 map 中
    data.forEach((item: any) => {
      let treeNode = {
        key: item.id,
        title: item.hierarchyName,
        iconName:
          item.hierarchyLevelNo !== "1" ? "nova-bumen" : "nova-huiyizuzhi",
        iconColor: item.hierarchyLevelNo !== "1" ? "#e74c3c" : "#165DFF",
        isLeaf: true,
        children: [],
        original: item,
      };
      if (item.hierarchyLevelNo === "0") {
        treeNode = {
          key: item.id,
          title: item.hierarchyName,
          iconName: "",
          iconColor: "",
          isLeaf: true,
          children: [],
          original: item,
        };
      }
      map[item.id] = treeNode;
    });
    // 构建树形结构
    data.forEach((item: any) => {
      const currentNode = map[item.id];
      const parentId = item.previousHierarchyId;
      const parentNode = map[parentId];
      if (parentNode) {
        parentNode.children.push(currentNode);
        parentNode.isLeaf = false;
      } else {
        tree.push(currentNode);
      }
    });
    return tree;
  };
  // 获取所有的层级信息
  const getAllHierarchy = async () => {
    const res: any = await HierarchyApi.getAllMainHierarchyContainer();
    setHierarchyList(convertToTree(res.mainHierarchyContainerList));
  };
  // 根据层级获取用户信息
  const getUsersByHierarchy = async (hierarchyId: string) => {
    const res: any =
      await HierarchyApi.getAllMainUserListByMainHierarchyContainerId(
        hierarchyId
      );
    setUserList(res.data);
  };
  // 获取所有用户
  const getAllUsers = async () => {
    const res: any =
      await HierarchyApi.getMainUserPageInfoByUuidAndFilterCondition({
        page: 1,
        size: 1000,
        filterCondition: [
          {
            condition: "=",
            field: "1",
            logicalConnectionWord: "AND",
            value: "1",
          },
        ],
      });
    setUserList(res.list);
  };
  // 点击树形节点查询用户
  const handleClickTreeNode = (node: any) => {
    if (node.key === "111") {
      getAllUsers();
    } else {
      getUsersByHierarchy(node.key);
    }
  };
  // 检查用户是否已选中
  const isUserSelected = (userId: string) => {
    return selectedUser.some((user: any) => user.id === userId);
  };
  // 切换用户选择状态
  const toggleUserSelection = (user: any) => {
    if (isUserSelected(user.id)) {
      setSelectedUser(selectedUser.filter((u: any) => u.id !== user.id));
    } else {
      setSelectedUser([...selectedUser, user]);
    }
  };
  const getParentKey = (key: React.Key, tree: TreeDataNode[]): React.Key => {
    let parentKey: React.Key;
    for (let i = 0; i < tree.length; i++) {
      const node = tree[i];
      console.log(node);
      if (node.children) {
        if (node.children.some((item) => item.key === key)) {
          parentKey = node.key;
        } else if (getParentKey(key, node.children)) {
          parentKey = getParentKey(key, node.children);
        }
      }
    }

    return parentKey!;
  };
  // 搜索部门
  const searchDepartment = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const newExpandedKeys = hierarchyList
      .map((item: any) => {
        if (item.title.indexOf(value) > -1) {
          return getParentKey(item.key, defaultData);
        }
        return null;
      })
      .filter(
        (item: any, i: number, self: any): item is React.Key =>
          !!(item && self.indexOf(item) === i)
      );

    setExpandedKeys(newExpandedKeys);
    setSearchValue(value);
    setAutoExpandParent(true);
  };
  const onExpand = (newExpandedKeys: React.Key[]) => {
    setExpandedKeys(newExpandedKeys);
    setAutoExpandParent(false);
  };
  const treeData = useMemo(() => {
    const loop = (data: TreeDataNode[]): TreeDataNode[] =>
      data.map((item) => {
        const strTitle = item.title as string;
        const title = <span key={item.key}>{strTitle}</span>;
        if (item.children) {
          return { title, key: item.key, children: loop(item.children) };
        }
        return {
          title,
          ...item,
        };
      });
    return loop(defaultData);
  }, [searchValue]);
  // 搜索用户
  const searchUser = (value: string) => {
    setUserList(
      userList.filter((item: any) => item.userName.indexOf(value) > -1)
    );
  };
  useEffect(() => {
    getAllHierarchy();
  }, []);
  return (
    <>
      <ProFormSelect
        label={props.label}
        labelCol={props.labelCol}
        width={props.width}
        fieldProps={{
          value: confirmSelect.map((user: any) => ({
            label: user.userName,
            value: user.id,
          })),
          open: false,
          labelRender: (item: any) => (
            <div className="flex items-center gap-1">{item.label}</div>
          ),
          maxTagPlaceholder: (omittedValues) => (
            <Tooltip
              styles={{ root: { pointerEvents: "none" } }}
              title={omittedValues.map(({ label }) => (
                <span>{label}</span>
              ))}
            >
              <span>+ {omittedValues.length} </span>
            </Tooltip>
          ),
          mode: "multiple",
          labelInValue: true,
          notFoundContent: null,
          suffixIcon: <MyIcon iconName="nova-tongxunlu" />,
          onOpenChange: (open: boolean) => setVisible(open),
          removeIcon: null,
          maxTagTextLength: 10,
          maxTagCount: 3,
          fieldNames: {
            label: "userName",
            value: "id",
          },
          placeholder: props.placeholder ?? "请选择组织架构",
        }}
      />
      <Modal
        open={visible}
        onCancel={() => setVisible(false)}
        width={"80%"}
        title="组织架构"
        className="address-book-modal"
        onOk={() => {
          setConfirmSelect(selectedUser);
          setVisible(false);
          props.onConfirm(
            confirmSelect.map((item: any) => ({
              hrupId: `${item?.id}$user#`,
              hrupName: item?.userName,
              hrupType: "user",
              hrupImg: item?.avatarImgUrl,
            }))
          );
        }}
      >
        <Layout style={{ minHeight: "400px", overflow: "hidden" }}>
          <Sider width={"25%"} style={{ background: "#fff" }}>
            <div className="h-full flex flex-col">
              <div className="border-b px-[24px] py-[12px] border-r border-t">
                <Search placeholder="搜索部门" onChange={searchDepartment} />
              </div>
              <div className="px-[24px] py-[12px] border-r flex-1">
                <Tree
                  treeData={hierarchyList}
                  onExpand={onExpand}
                  expandedKeys={expandedKeys}
                  autoExpandParent={autoExpandParent}
                  onSelect={(selectedKeys: any, e: any) => {
                    handleClickTreeNode(e.node);
                  }}
                  titleRender={(node: any) => (
                    <div className="flex items-center gap-1">
                      <MyIcon
                        iconName={node?.iconName}
                        color={node?.iconColor}
                      />
                      {node?.title}
                    </div>
                  )}
                />
              </div>
            </div>
          </Sider>
          <Content
            style={{ background: "#fff" }}
            className="overflow-hidden flex flex-col h-[400px]"
          >
            <div>
              <div className="border-b px-[24px] py-[12px] border-r border-t">
                <Search
                  style={{ marginBottom: 8 }}
                  placeholder="搜索成员"
                  onSearch={searchUser}
                />
                <div></div>
              </div>
            </div>
            {userList?.length === 0 ? (
              <div className="flex items-center flex-1 justify-center text-sm text-neutral-500">
                暂无成员
              </div>
            ) : (
              <div className="px-[24px] py-[12px]  overflow-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {userList?.map((item: any) => (
                  <Card hoverable key={item.id} className="h-auto">
                    <Card.Meta
                      avatar={
                        <div className="p-[1px] flex items-center justify-center rounded-full bg-neutral-300">
                          <Avatar src={item.avatarImgUrl ?? ""}></Avatar>
                        </div>
                      }
                      title={
                        <div className="justify-between items-center flex">
                          <h1>{item.userName}</h1>
                          <div
                            className={`flex items-center justify-center rounded-full p-1 cursor-pointer ${
                              isUserSelected(item.id)
                                ? "bg-blue-500"
                                : "bg-neutral-200"
                            }`}
                            onClick={() => {
                              toggleUserSelection(item);
                            }}
                          >
                            {isUserSelected(item.id) ? (
                              <MyIcon iconName="nova-gouxuan" color="white" />
                            ) : (
                              <MyIcon iconName="nova-plus" />
                            )}
                          </div>
                        </div>
                      }
                      description={
                        <>
                          <p className="text-xs flex items-center text-neutral-500 ">
                            <MyIcon iconName="nova-dianhua" className="mr-1" />
                            {item?.phone}
                          </p>
                          <p className="text-xs flex items-center text-neutral-500">
                            <MyIcon iconName="nova-youxiang" className="mr-1" />
                            {item?.email}
                          </p>
                        </>
                      }
                    />
                  </Card>
                ))}
              </div>
            )}
          </Content>
        </Layout>
        <div className="px-[24px] py-[12px] border-t border-b">
          {selectedUser?.length > 0 ? (
            <div>
              <div className="flex flex-wrap gap-2">
                {selectedUser.map((item: any) => (
                  <Tag
                    closable
                    key={item.id}
                    icon={<Avatar size={20} src={item.avatarImgUrl ?? ""} />}
                    color="#55acee"
                    onClose={() => {
                      setSelectedUser(
                        selectedUser?.filter((i: any) => i.id !== item.id)
                      );
                    }}
                  >
                    <span className="ml-1">{item.userName}</span>
                  </Tag>
                ))}
              </div>
              <div className="text-sm text-right text-neutral-500">
                已选中 {selectedUser?.length} 人
              </div>
            </div>
          ) : (
            <div className="text-sm text-neutral-500">尚未选择任何人员</div>
          )}
        </div>
      </Modal>
    </>
  );
};
export default AddressBook;
