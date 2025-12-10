import { applicationApi } from "@/api/methods/application";
import MyIcon from "@/components/MyIcon";
import { history, useLocation, useParams } from "@umijs/max";
import { Spin } from "antd";
import {
  ActionSheet,
  Card,
  ErrorBlock,
  Grid,
  Button as MobileButton,
  Dropdown as MobileDropdown,
  Modal as MobileModal,
  Tag as MobileTag,
  SearchBar,
  Selector,
} from "antd-mobile";
import { useEffect, useRef, useState } from "react";

const MobileData = () => {
  const { uiType } = useParams();
  const { search } = useLocation();
  const tableName = new URLSearchParams(search).get("tableName");
  const formId = new URLSearchParams(search).get("formId");
  const filterDropdownRef = useRef<any>(null);
  const [total, setTotal] = useState(0);
  const scrollRef = useRef<any>(null);
  const [mobileFormDataList, setMobileFormDataList] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [actionVisible, setActionVisible] = useState<boolean>(false);
  const [selectedData, setSelectedData] = useState<any>({});
  const [allFieldDatabaseInfo, setAllFieldDatabaseInfo] = useState<any>([]);
  // 移动端分页
  const [mobilePage, setMobilePage]: any = useState(1);
  // 获取表单数据
  const getFormDataList = async (params: any) => {
    const res: any = await applicationApi.getFormData(params);
    setTotal(res?.total || 0);
    setMobileFormDataList([...mobileFormDataList, ...(res?.list || [])]);
  };
  // 获取表单布局信息
  const getFormLayout = async (formId: string) => {
    const res: any = await applicationApi.getFormLayout({
      relatedFormId: formId,
    });
    setAllFieldDatabaseInfo(
      JSON.parse(res?.data[0]?.layoutInfo)?.allFieldDatabaseInfo || []
    );
  };
  useEffect(() => {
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
      ],
    });
    getFormLayout(formId || "");
  }, [tableName]);
  return (
    <div className="h-full flex flex-col overflow-x-hidden">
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
      {/* 数据列表 */}
      <div
        className="p-2 flex-1 bg-gray-100 space-y-2 overflow-x-hidden relative"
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
        {mobileFormDataList?.map((data: any) => (
          <Card
            title={
              <div className="flex items-center gap-2">
                <span className="text-stone-800">{data?.data_name ?? ""}</span>
                <MobileTag color={data?.status === "1" ? "success" : "warning"}>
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
              {allFieldDatabaseInfo?.map((item: any) => (
                <Grid.Item span={1} key={item?.coreFieldName}>
                  <div>
                    <span className="text-stone-800">
                      {item?.showFieldName ?? ""}：
                    </span>
                    <span className="text-black">
                      {data[item?.coreFieldName ?? ""]}
                    </span>
                  </div>
                </Grid.Item>
              ))}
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
                  `/home/${uiType}/mobile/detail?formId=${formId}&tableName=${tableName}&id=${selectedData.id}`
                ),
            },
            {
              text: "修改",
              key: "edit",
              onClick: () =>
                history.push(
                  `/home/${uiType}/mobile/edit?formId=${formId}&tableName=${tableName}&id=${selectedData.id}`
                ),
            },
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
                        {/* {selectedData?.data_name} */}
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
          onClose={() => setActionVisible(false)}
        />
      </div>

      <div className="sticky flex items-center justify-center bottom-0 p-2 bg-white">
        <MobileButton
          block
          color="primary"
          onClick={() =>
            history.push(`/home/${uiType}/mobile/add?formId=${formId}`)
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
