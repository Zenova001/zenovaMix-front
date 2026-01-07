import objectApi from "@/api/methods/object";
import MyIcon from "@/components/MyIcon";
import { showComponetValue } from "@/utils/obj";
import { history, useLocation, useParams } from "@umijs/max";
import { Card, Spin } from "antd";
import {
  ActionSheet,
  ErrorBlock,
  Grid,
  JumboTabs,
  Button as MobileButton,
  Dropdown as MobileDropdown,
  Modal as MobileModal,
  SearchBar,
  Selector,
  Toast,
} from "antd-mobile";
import { useEffect, useRef, useState } from "react";
import "./index.less";
const MobileData = () => {
  const { uiType } = useParams();
  const { search } = useLocation();
  const tableName = new URLSearchParams(search).get("tableName");
  const objectId = new URLSearchParams(search).get("objectId");
  const filterDropdownRef = useRef<any>(null);
  const [total, setTotal] = useState(0);
  const scrollRef = useRef<any>(null);
  const [mobileFormDataList, setMobileFormDataList] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [actionVisible, setActionVisible] = useState<boolean>(false);
  const [selectedData, setSelectedData] = useState<any>({});
  const [allFieldDatabaseInfo, setAllFieldDatabaseInfo] = useState<any>([]);
  // 当前表单视图
  const [currentFormView, setCurrentFormView] = useState<any>({});
  // 对象关联信息
  const [objectAssociatedInfo, setObjectAssociatedInfo] = useState<any>([]);
  // 移动端分页
  const [mobilePage, setMobilePage]: any = useState(1);
  // 获取表单数据
  const getFormDataList = async (params: any) => {
    setLoading(true);
    const res: any = await objectApi.getObjectInstancePage(params);
    setTotal(res?.data?.total || 0);

    setMobileFormDataList((prev: any) => [...prev, ...(res?.data?.list || [])]);
    setLoading(false);
  };
  // 获取对象关联信息
  const getObjectAssociatedInfo = async () => {
    const res: any = await objectApi.getObjectById({
      coId: objectId,
      body: ["CoFormView", "CustomTable"],
    });
    setObjectAssociatedInfo(res?.data || null);
    setCurrentFormView(res?.data?.coFormViewList?.[0] || {});
  };
  useEffect(() => {
    getObjectAssociatedInfo();
  }, [objectId]);
  useEffect(() => {
    if (!currentFormView?.id) return;
    setMobileFormDataList([]);
    getFormDataList({
      page: mobilePage,
      size: 10,
      tableName: tableName || "",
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
  }, [currentFormView]);
  return (
    <div className="h-full flex flex-col overflow-x-hidden mobile-form-data-box">
      <div className="flex sticky top-0 justify-between bg-white p-2 gap-2 items-center z-10">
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
              {allFieldDatabaseInfo?.length ? (
                <div>
                  {allFieldDatabaseInfo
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
                    />
                  </div>
                  <div>
                    <MobileButton color="primary" block>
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
      <div className="flex-1 overflow-auto">
        {currentFormView?.id && (
          <JumboTabs
            activeKey={currentFormView?.id}
            onChange={(key: string) => {
              setCurrentFormView(
                objectAssociatedInfo?.coFormViewList?.find(
                  (item: any) => item?.id === key
                ) || {}
              );
            }}
          >
            {objectAssociatedInfo?.coFormViewList?.map((item: any) => (
              <JumboTabs.Tab
                title={item?.coFormViewName ?? ""}
                description={""}
                key={item?.id ?? ""}
              >
                {/* 数据列表 */}
                <div
                  className="p-2 bg-gray-100 h-full space-y-2 relative overflow-auto"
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
                      await getFormDataList({
                        page: mobilePage + 1,
                        size: 10,
                        tableName: tableName || "",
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
                  {mobileFormDataList?.map((data: any, index: number) => (
                    <Card
                      title={
                        <div className="flex items-center gap-2">
                          <span className="text-stone-800">
                            {data?.dataName ?? ""}
                          </span>
                        </div>
                      }
                      key={index}
                      onClick={() => {
                        setActionVisible(true);
                        setSelectedData(data);
                      }}
                    >
                      <Grid columns={2} gap={8}>
                        {currentFormView?.mobileViewComponentList?.map(
                          (item: any) => (
                            <Grid.Item span={1} key={item?.componentId}>
                              <div>
                                <span className="text-stone-800">
                                  {item?.componentLabel ?? ""}：
                                </span>
                                <span className="text-black">
                                  {showComponetValue(
                                    data?.coFormView?.mobileViewComponentList?.filter(
                                      (comp: any) =>
                                        comp?.componentId === item?.componentId
                                    )?.[0]
                                  )}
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
                      {
                        text: "查看",
                        key: "view",
                        onClick: () =>
                          history.push(
                            `/home/${uiType}/mobile/detail?objectId=${objectId}&tableName=${tableName}&id=${selectedData.id}`
                          ),
                      },
                      {
                        text: "修改",
                        key: "edit",
                        onClick: () =>
                          history.push(
                            `/home/${uiType}/mobile/edit?objectId=${objectId}&tableName=${tableName}&id=${selectedData.id}`
                          ),
                      },
                      {
                        text: "删除",
                        key: "delete",
                        danger: true,
                        onClick: () => {
                          MobileModal.confirm({
                            content: (
                              <p className="text-center">
                                是否删除
                                <span className="text-red-500"></span>
                                这条数据
                              </p>
                            ),
                            onConfirm: async () => {
                              const res: any =
                                await objectApi.deleteObjectInstance({
                                  tableName: tableName,
                                  id: selectedData.id,
                                });
                              if (res?.code === "200") {
                                Toast.show({
                                  icon: "success",
                                  duration: 8500,
                                  maskClickable: false,
                                  content: "删除成功",
                                });
                                setActionVisible(false);
                                setMobileFormDataList(
                                  mobileFormDataList?.filter(
                                    (item: any) => item.id !== selectedData.id
                                  )
                                );
                              }
                            },
                          });
                        },
                      },
                    ]}
                    onAction={() => setActionVisible(false)}
                    onClose={() => setActionVisible(false)}
                  />
                </div>
              </JumboTabs.Tab>
            ))}
          </JumboTabs>
        )}
      </div>

      <div className=" flex items-center justify-center bottom-0 p-2 bg-white">
        <MobileButton
          block
          color="primary"
          onClick={() =>
            history.push(`/home/${uiType}/mobile/add?objectId=${objectId}`)
          }
        >
          新增
        </MobileButton>
      </div>
      {/* 加载中 */}
      <MobileModal
        visible={loading}
        title={<Spin size="large" />}
        content="加载中..."
        destroyOnClose
      />
    </div>
  );
};
export default MobileData;
