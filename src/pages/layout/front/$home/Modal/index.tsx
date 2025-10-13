import { applicationApi } from "@/api/methods/application";
import DynamicComponent from "@/components/DynamicComponent/application";
import Loading from "@/components/Loading";
import MyIcon from "@/components/MyIcon";
import { decryptUserInfo } from "@/utils/decrypt";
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
  ActionSheet,
  Card,
  ErrorBlock,
  Grid,
  Button as MobileButton,
  Dropdown as MobileDropdown,
  Form as MobileForm,
  Modal as MobileModal,
  Tag as MobileTag,
  Toast as MobileToast,
  NavBar,
  SearchBar,
  Selector,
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
                <NavBar
                  onBack={() => history.push(`/home/${params.uiType}`)}
                  right={right}
                >
                  {appInfo?.appModuleName ?? ""}
                </NavBar>
                <div className="flex flex-1">
                  <div>
                    <SideBar activeKey={sideBarKey} onChange={setSideBarKey}>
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
                          sideBarKey === item.id ? "block" : "hidden"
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
                                getFormData({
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
                              }
                            }}
                            options={item.children}
                          />
                        ) : (
                          <div>
                            <ErrorBlock
                              status="empty"
                              style={{
                                width: "100%",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Swiper.Item>
              {/* 数据页 */}
              <Swiper.Item>
                <div className="h-full flex flex-col">
                  <NavBar
                    right={right}
                    onBack={() => {
                      swiperRef.current?.swipeTo(0);
                      filterDropdownRef.current?.close();
                    }}
                  >
                    {selectFormInfo?.formName ?? ""}
                  </NavBar>
                  <div className="sticky flex justify-between top-0 bg-white p-2 gap-2 items-center">
                    <SearchBar placeholder="请输入内容" className="flex-1" />
                    <MobileDropdown ref={filterDropdownRef}>
                      <MobileDropdown.Item
                        key="filter"
                        title={
                          <div>
                            <MyIcon
                              iconName="nova-a-guangqi_guolv11x"
                              size={22}
                              color="#666"
                            />
                          </div>
                        }
                      >
                        <div className="p-2">
                          {selectFormInfo?.customFormFieldList?.length > 0 ? (
                            <div>
                              {selectFormInfo?.customFormFieldList
                                ?.filter(
                                  (item: any) =>
                                    item.componentType === "custom_select" ||
                                    item.componentType === "custom_radio"
                                )
                                .map((item: any) => (
                                  <div className="mb-2" key={item.id}>
                                    <p>{item?.fieldShowName ?? ""}</p>
                                    <Selector
                                      options={
                                        JSON.parse(item?.componentInfo)
                                          ?.selectOptionArray || []
                                      }
                                      multiple
                                      onChange={(val: any) => {
                                        setFilterConditionList(
                                          val.map((f: any) => ({
                                            condition: "=",
                                            field: item.fieldName,
                                            logicalConnectionWord: "AND",
                                            value: f,
                                          }))
                                        );
                                      }}
                                    />
                                  </div>
                                ))}
                              <div className="mb-2">
                                <p>状态</p>
                                <Selector
                                  options={[
                                    {
                                      label: "有效",
                                      value: "1",
                                    },
                                    {
                                      label: "无效",
                                      value: "0",
                                    },
                                  ]}
                                  multiple
                                  onChange={(val: any) => {
                                    setFilterConditionList(
                                      val.map((f: any) => ({
                                        condition: "=",
                                        field: "status",
                                        logicalConnectionWord: "AND",
                                        value: f,
                                      }))
                                    );
                                  }}
                                />
                              </div>
                              <div>
                                <MobileButton
                                  color="primary"
                                  block
                                  onClick={() => {
                                    getFormData({
                                      tableName:
                                        selectFormInfo?.formFieldDataTable ||
                                        "",
                                      filterConditionList: [
                                        ...filterConditionList,
                                        {
                                          condition: "=",
                                          field: "1",
                                          logicalConnectionWord: "AND",
                                          value: "1",
                                        },
                                      ],
                                    });
                                    filterDropdownRef.current?.close();
                                  }}
                                >
                                  确定
                                </MobileButton>
                              </div>
                            </div>
                          ) : (
                            <ErrorBlock
                              status="empty"
                              style={{
                                width: "100%",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            />
                          )}
                        </div>
                      </MobileDropdown.Item>
                    </MobileDropdown>
                  </div>
                  {/* 数据列表 */}
                  <div
                    className="p-2 flex-1 bg-gray-100 space-y-2 overflow-auto relative"
                    ref={scrollRef}
                    onScroll={async () => {
                      if (total === mobileFormDataList?.length) return;
                      if (
                        scrollRef.current?.scrollTop +
                          scrollRef.current?.clientHeight +
                          50 >=
                        scrollRef.current?.scrollHeight
                      ) {
                        setLoading(true);
                        const data = await getFormDataList({
                          page: mobilePage + 1,
                          size: 10,
                          tableName: selectFormInfo?.formFieldDataTable || "",
                          filterConditionList: [
                            {
                              condition: "=",
                              field: "1",
                              logicalConnectionWord: "AND",
                              value: "1",
                            },
                          ],
                        });
                        setMobileFormDataList([
                          ...mobileFormDataList,
                          ...(data?.list || []),
                        ]);
                        setMobilePage(mobilePage + 1);
                        setLoading(false);
                      }
                    }}
                  >
                    {mobileFormDataList?.length === 0 && (
                      <div>
                        <ErrorBlock
                          status="empty"
                          style={{
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          fullPage
                        />
                      </div>
                    )}
                    {mobileFormDataList?.map((data: any) => (
                      <Card
                        title={
                          <div className="flex items-center gap-2">
                            <span className="text-stone-800">
                              {data?.data_name ?? ""}
                            </span>
                            <MobileTag
                              color={
                                data?.status === "1" ? "success" : "warning"
                              }
                            >
                              {data?.status === "1" ? "有效" : "无效"}
                            </MobileTag>
                          </div>
                        }
                        key={data.id}
                        onClick={() => {
                          setActionVisible(true);
                          setSelectedData(data);
                        }}
                      >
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
                    <ActionSheet
                      visible={actionVisible}
                      actions={[
                        { text: "查看", key: "view" },
                        { text: "修改", key: "edit" },
                        {
                          text: "删除",
                          key: "delete",
                          danger: true,
                          onClick: () =>
                            MobileModal.confirm({
                              content: (
                                <p className="text-center">
                                  是否删除
                                  <span className="text-red-500">
                                    {selectedData.data_name}
                                  </span>
                                  这条数据
                                </p>
                              ),
                              onConfirm: async () => {
                                console.log(1);
                              },
                            }),
                        },
                      ]}
                      onAction={handleAction}
                      onClose={() => setActionVisible(false)}
                    />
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
                  <NavBar
                    right={right}
                    onBack={() => swiperRef.current?.swipeTo(1)}
                  >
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
                        {JSON.parse(formLayout[0].layoutInfo)
                          .allFormComponentInfo?.filter(
                            (item: any) => item?.componentType !== "custom_void"
                          )
                          .map((component: any) => (
                            <MobileForm.Item
                              key={component.componentId}
                              name={component.fieldInfo?.coreFieldName}
                              label={component?.label ?? ""}
                              rules={component?.rules || []}
                            >
                              <DynamicComponent
                                key={component.componentId}
                                type={component?.componentType ?? ""}
                                props={component}
                              />
                            </MobileForm.Item>
                          ))}
                      </MobileForm>
                    ) : null}
                  </div>
                </div>
              </Swiper.Item>
              {/* 编辑页或者查看页 */}
              <Swiper.Item>
                {/* 编辑 */}
                <div className="h-full flex flex-col">
                  <NavBar
                    right={right}
                    onBack={() => swiperRef.current?.swipeTo(1)}
                  >
                    {selectFormInfo?.formName ?? ""}
                  </NavBar>
                  <div
                    className="p-2 flex-1 bg-gray-100 space-y-2 overflow-auto relative"
                    key={selectedData?.id}
                  >
                    {formFieldAndComponent?.obj_aev_layout_id ? (
                      <MobileForm name="mobileEditForm" form={editForm}>
                        {JSON.parse(formFieldAndComponent.obj_aev_layout)
                          ?.allFormComponentInfo?.filter(
                            (item: any) => item?.componentType !== "custom_void"
                          )
                          .map((component: any) => (
                            <MobileForm.Item
                              key={component?.componentId}
                              name={component.fieldInfo?.coreFieldName}
                              label={component?.label ?? ""}
                              rules={component?.rules || []}
                            >
                              <DynamicComponent
                                key={component.componentId}
                                type={component?.componentType ?? ""}
                                props={component}
                                disabled={activeKey === "view"}
                              />
                            </MobileForm.Item>
                          ))}
                      </MobileForm>
                    ) : null}
                  </div>
                  {activeKey === "edit" && (
                    <div className="flex items-center justify-center gap-4 p-2 bg-[rgb(243,244,246)]">
                      <div className="flex items-center flex-col justify-center gap-1">
                        <MyIcon
                          iconName="nova-baocuncaogao"
                          color="#333"
                          size={24}
                        />
                        <p className="text-center text-[#333]">存草稿</p>
                      </div>
                      <MobileButton
                        block
                        type="submit"
                        color="primary"
                        size="large"
                        className="flex-1"
                        onClick={handleSubmit}
                      >
                        提交
                      </MobileButton>
                    </div>
                  )}
                </div>
              </Swiper.Item>
            </Swiper>
            <Loading Loading={loading} />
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
