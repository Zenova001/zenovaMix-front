import MyIcon from "@/components/MyIcon";
import { AppstoreTwoTone, BookOutlined } from "@ant-design/icons";
import { ProFormSelect } from "@ant-design/pro-components";
import {
  Card,
  Empty,
  Input,
  Layout,
  Modal,
  Tag,
  Tooltip,
  TreeDataNode,
} from "antd";
import { useState } from "react";
import "./index.less";
const { Sider, Content } = Layout;
const { Search } = Input;
const defaultData: TreeDataNode[] = [];
const ObjectSelect = (props: any) => {
  const [visible, setVisible] = useState(false);
  const [hierarchyList, setHierarchyList]: any = useState([]);
  const [userList, setUserList]: any = useState([]);
  const [selectedItems, setSelectedItems]: any = useState(
    props.value?.map((item: any) => ({
      label: item.title,
      value: item.id,
    })) || []
  );
  const [dataSource, setDataSource] = useState(props?.data || defaultData);
  const [selected, setSelected]: any = useState(props?.data?.[0] || {});
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>(["111"]);
  const [searchValue, setSearchValue] = useState("");
  const [autoExpandParent, setAutoExpandParent] = useState(true);
  const [confirmSelect, setConfirmSelect] = useState(
    props.value?.map((item: any) => ({
      label: item.hrupName,
      value: item.hrupId,
    })) || []
  );
  // 检查用户是否已选中
  const isSelected = (Id: string) => {
    return selectedItems.some((item: any) => item.id === Id);
  };
  // 切换用户选择状态
  const toggleUserSelection = (item: any) => {
    if (isSelected(item.id)) {
      setSelectedItems(selected.filter((u: any) => u.id !== item.id));
    } else {
      if (selected.length < props.maxCount) {
        setSelectedItems([...selected, item]);
      } else {
        setSelectedItems([item]);
      }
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
  // 搜索用户
  const searchUser = (value: string) => {
    setUserList(
      userList.filter((item: any) => item.userName.indexOf(value) > -1)
    );
  };
  return (
    <>
      <ProFormSelect
        label={props.label}
        labelCol={props.labelCol}
        fieldProps={{
          value: confirmSelect.map((item: any) => ({
            label: item.title,
            value: item.id,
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
          size: props.size ?? "medium",
          mode: "multiple",
          labelInValue: true,
          notFoundContent: null,
          suffixIcon: <BookOutlined />,
          onOpenChange: (open: boolean) => setVisible(open),
          removeIcon: null,
          maxTagTextLength: 10,
          maxTagCount: 3,
          maxCount: props.maxCount ?? 1,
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
        title={props.title}
        className="address-book-modal"
        onOk={() => {
          setConfirmSelect(selectedItems);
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
                <Search placeholder="搜索名称" onChange={searchDepartment} />
              </div>
              <div className="px-[24px] py-[12px] border-r flex-1">
                <>
                  {dataSource.length ? (
                    dataSource.map((item: any) => (
                      <div
                        className={`flex items-center cursor-pointer ${
                          selected?.id === item?.id
                            ? "bg-blue-500 text-white"
                            : ""
                        } p-2 hover:text-blue-500 cursor-pointer transition-all`}
                        key={item?.id}
                        onClick={() => {
                          setSelected(item);
                        }}
                      >
                        <AppstoreTwoTone className="mr-2" />
                        <span>{item?.title ?? ""}</span>
                      </div>
                    ))
                  ) : (
                    <div className="h-full w-full flex items-center justify-center">
                      <Empty
                        styles={{
                          root: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                          },
                        }}
                      />
                    </div>
                  )}
                </>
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
                  placeholder="输入内容"
                  onSearch={searchUser}
                />
                <div></div>
              </div>
            </div>
            {selected?.children?.length ? (
              <div className="px-[24px] py-[12px]  overflow-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {selected?.children?.map((item: any) => (
                  <Card hoverable key={item.id} className="h-auto">
                    <Card.Meta
                      title={
                        <div className="justify-between items-center flex">
                          <h1>{item.title}</h1>
                          <div
                            className={`flex items-center justify-center rounded-full p-1 cursor-pointer ${
                              isSelected(item.id)
                                ? "bg-blue-500"
                                : "bg-neutral-200"
                            }`}
                            onClick={() => {
                              toggleUserSelection(item);
                            }}
                          >
                            {isSelected(item.id) ? (
                              <MyIcon iconName="nova-gouxuan" color="white" />
                            ) : (
                              <MyIcon iconName="nova-plus" />
                            )}
                          </div>
                        </div>
                      }
                    />
                  </Card>
                ))}
              </div>
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <Empty
                  styles={{
                    root: {
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    },
                  }}
                />
              </div>
            )}
          </Content>
        </Layout>
        <div className="px-[24px] py-[12px] border-t border-b">
          {selectedItems?.length > 0 ? (
            <div>
              <div className="flex flex-wrap gap-2">
                {selectedItems.map((item: any) => (
                  <Tag
                    closable
                    key={item.id}
                    icon={<span className="mr-1">{item.title ?? ""}</span>}
                    color="#55acee"
                    onClose={() => {
                      setSelectedItems(
                        selectedItems?.filter((i: any) => i.id !== item.id)
                      );
                    }}
                  >
                    <span className="ml-1">{item.userName}</span>
                  </Tag>
                ))}
              </div>
              <div className="text-sm text-right text-neutral-500">
                已选中 {selectedItems?.length}
              </div>
            </div>
          ) : (
            <div className="text-sm text-neutral-500">
              {props?.emtySelectTip ?? "尚未选择"}
            </div>
          )}
        </div>
      </Modal>
    </>
  );
};
export default ObjectSelect;
