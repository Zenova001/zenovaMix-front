import { applicationApi } from "@/api/methods/application";
import objectApi from "@/api/methods/object";
import defaultField from "@/const/field";
import { filterObjectArrayByFields } from "@/utils/obj";
import { BookOutlined, DownOutlined } from "@ant-design/icons";
import { ProFormSelect, ProTable } from "@ant-design/pro-components";
import {
  Empty,
  Input,
  Layout,
  Modal,
  Tag,
  Tooltip,
  Tree,
  TreeDataNode,
} from "antd";
import { useCallback, useEffect, useState } from "react";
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
  const [selected, setSelected]: any = useState(props?.data?.[0] || null);
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>(["111"]);
  const [searchValue, setSearchValue] = useState("");
  const [autoExpandParent, setAutoExpandParent] = useState(true);
  const [appListInfo, setAppListInfo]: any = useState([]);
  const [confirmSelect, setConfirmSelect] = useState(
    props.value?.map((item: any) => ({
      label: item.hrupName,
      value: item.hrupId,
    })) || []
  );
  const [currentFormView, setCurrentFormView]: any = useState({});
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
  // 转换数组数据为树形结构
  const transformArrayData = useCallback(
    (dataList: any[]) => {
      // 遍历数组中的每个元素，逐个转换
      return dataList.map((item, parentIndex) => {
        // 处理当前项的customObjectList，生成子节点
        const children = (item.customObjectList || []).map(
          (childItem: any, childIndex: number) => ({
            title: childItem.objectName,
            key: childItem.id, // 父节点索引-0-子节点索引，保证全局唯一
            ...childItem, // 保留原属性，可选
            disabled:
              props?.type === "single" && childItem.id !== props?.fixedObjectId,
          })
        );

        // 返回单个树形节点
        return {
          title: item.applicationName,
          key: item.id,
          children: children,
        };
      });
    },
    [props]
  );
  // 所有应用信息
  const getAllAppInfo = useCallback(async () => {
    try {
      const res: any = await applicationApi.getApplicationAllList();
      setAppListInfo(transformArrayData(res?.data.objInfoList));
    } catch (err) {
      console.log(err);
    }
  }, [transformArrayData]);
  // 处理选中的对象
  const handleTreeSelect = async (selectedKeys: React.Key[], info: any) => {
    const res: any = await objectApi.getObjectById({
      coId: selectedKeys?.[0],
      body: ["CoFormView", "CustomTable"],
    });
    if (res.code === "200") {
      setSelected(res?.data || {});
      setCurrentFormView(res?.data?.coFormViewList?.[0] || {});
    }
  };

  useEffect(() => {
    if (visible) {
      getAllAppInfo();
    }
  }, [visible]);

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
        destroyOnHidden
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
                  {appListInfo.length ? (
                    // appListInfo.map((item: any) => (
                    //   <div
                    //     className={`flex items-center cursor-pointer ${
                    //       selected?.id === item?.id
                    //         ? "bg-blue-500 text-white"
                    //         : ""
                    //     } p-2  cursor-pointer transition-all`}
                    //     key={item?.id}
                    //     onClick={() => {
                    //       setSelected(item);
                    //     }}
                    //   >
                    //     <AppstoreTwoTone className="mr-2" />
                    //     <span>{item?.applicationName ?? ""}</span>
                    //   </div>
                    // ))
                    <Tree
                      showLine
                      switcherIcon={<DownOutlined />}
                      onSelect={handleTreeSelect}
                      treeData={appListInfo}
                    />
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
            className="overflow-hidden flex flex-col h-[600px]"
          >
            <div className="px-[24px] py-[12px] border-r border-t h-full overflow-auto">
              {selected ? (
                <ProTable
                  tableClassName="app-data-table"
                  columns={selected?.customTable?.ctFieldList
                    ?.filter(
                      (item: any) => !defaultField.includes(item.fieldName)
                    )
                    ?.map((item: any) => ({
                      title: item.fieldShowName,
                      dataIndex: item.fieldName,
                      key: item.fieldName,
                      render: (text: any, record: any) => (
                        <div className="flex items-center gap-1">
                          <span>{record[item.fieldName]}</span>
                        </div>
                      ),
                    }))}
                  rowSelection={{
                    type: "checkbox",
                    onChange: (
                      selectedRowKeys: React.Key[],
                      selectedData: any[]
                    ) => {
                      const newSelectedItems = filterObjectArrayByFields(
                        selectedData,
                        ["co_id", "data_name", ...props.showFields]
                      );
                      setSelectedItems(newSelectedItems);
                    },
                  }}
                  cardBordered
                  scroll={{ x: 200 * 5, y: `calc(100vh - 600px)` }}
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
                  request={async (params) => {
                    const res: any = await objectApi.getObjectInstancePage({
                      page: params.current,
                      size: params.pageSize,
                      tableName: selected?.tableName || "",
                      filterConditionList: [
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
                          value: currentFormView?.id || "''",
                        },
                      ],
                    });
                    console.log(
                      res?.data?.list.map(
                        (item: any) => item.dynamicFieldValues
                      )
                    );

                    return {
                      success: res?.code === "200",
                      data:
                        res?.data?.list.map(
                          (item: any) => item?.dynamicFieldValues
                        ) || {},
                      total: res?.data?.total || 0,
                    };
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
                  headerTitle={selected?.objectName || "高级表格"}
                  onRow={(record: any) => ({
                    onSelect: () => {
                      console.log(record);
                    },
                  })}
                />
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
            </div>
          </Content>
        </Layout>
        <div className="px-[24px] py-[12px] border-t border-b">
          {selectedItems?.length > 0 ? (
            <div>
              <div className="flex flex-wrap gap-2">
                {selectedItems?.map((item: any) => (
                  <Tag
                    closable
                    key={item.id}
                    icon={<span className="mr-1">{item.title ?? ""}</span>}
                    color="#55acee"
                    onClose={() => {
                      setSelectedItems(
                        selectedItems?.filter(
                          (i: any) => i?.co_id !== item?.co_id
                        )
                      );
                    }}
                  >
                    <span className="ml-1">
                      {item?.data_name ?? item?.co_id}
                    </span>
                  </Tag>
                ))}
              </div>
              <div className="text-sm text-right text-neutral-500">
                已选中 {selectedItems?.length}
              </div>
            </div>
          ) : (
            <div className="text-sm text-neutral-500">尚未选择任何实例</div>
          )}
        </div>
      </Modal>
    </>
  );
};
export default ObjectSelect;
