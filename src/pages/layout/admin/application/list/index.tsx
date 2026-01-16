import { moduleApi } from "@/api/methods/application";
import CustomEmpty from "@/components/Empty";
import {
  AppstoreOutlined,
  SearchOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import { useModel } from "@umijs/max";
import { Button, Card, Input } from "antd";
import { useEffect, useState } from "react";
import "./index.less";
const ApplicationListPage: React.FC = () => {
  const [appList, setAppList] = useState<any[]>([]);
  const { initialState } = useModel("@@initialState");
  const getAppList = async () => {
    const res: any = await moduleApi.getApplicationModuleInfo({
      page: 1,
      size: 25,
      filterConditionList: [
        {
          condition: "=",
          field: "1",
          logicalConnectionWord: "AND",
          value: "1",
        },
        {
          condition: "=",
          field: "status",
          logicalConnectionWord: "AND",
          value: "'ENABLED'",
        },
      ],
    });
    setAppList(res?.data?.list || []);
  };
  useEffect(() => {
    getAppList();
  }, []);
  return (
    <>
      <div className="w-full app-list">
        <Card className="app-list-top">
          {/* 场景分类 */}
          <div
            className="grid gap-2"
            style={{
              gridTemplateColumns: "repeat(8, 1fr)",
              gridTemplateRows: " repeat(auto, 1fr)",
            }}
          >
            <div className="hover:bg-[#E0EBFE]  hover:text-[#2ea1ff] transition-all rounded-md cursor-pointer">
              <div className="p-2 flex items-center justify-center gap-1">
                <AppstoreOutlined />
                <div className="text-center">全部场景</div>
              </div>
            </div>
            {appList.map((item) => (
              <div
                key={item?.id}
                className="hover:bg-[#E0EBFE] hover:text-[#2ea1ff] transition-all rounded-md cursor-pointer"
              >
                <div className="p-2 flex items-center justify-center gap-1">
                  <ToolOutlined />
                  <div className="text-center">{item?.moduleName}</div>
                </div>
              </div>
            ))}
            <div></div>
            <div style={{ gridColumn: " span 2" }}>
              <Input placeholder="请输入场景名称" prefix={<SearchOutlined />} />
            </div>
          </div>
        </Card>
        {/* 场景应用 */}
        {appList.map((item) => (
          <div
            className="container py-2 px-4 mb-2"
            style={{ margin: "0 auto" }}
            key={item?.id}
          >
            <div className="flex justify-between items-center mb-4">
              <h1 className="flex justify-center items-center text-xl gap-2 font-bold">
                <img
                  src={item?.icon ? `${process.env.IMG_URL}${item?.icon}` : ""}
                  alt={item?.moduleName}
                  width={24}
                  draggable={false}
                />
                {item?.moduleName}
              </h1>
              <Button size="small" type="link">
                查看更多
              </Button>
            </div>
            {item?.coApplicationDTOList?.length ? (
              <div
                className="grid gap-8"
                style={{
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gridTemplateRows: " repeat(auto, 1fr)",
                }}
              >
                {item?.coApplicationDTOList?.map((appItem: any) => (
                  <Card
                    key={appItem?.id}
                    className=" cursor-pointer app-card"
                    onClick={() => {
                      const { protocol, hostname, port } = window.location;
                      window.open(
                        `${protocol}//${hostname}:${port}` +
                          "/sys/application/detail?appId=" +
                          appItem?.id
                      );
                    }}
                  >
                    <img
                      src={
                        appItem?.icon
                          ? `${process.env.IMG_URL}${appItem?.icon}`
                          : ""
                      }
                      alt={appItem?.applicationName}
                      className="w-12 rounded-md"
                    />
                    <div className="text-sm font-medium">
                      {appItem?.applicationName}
                      <p className="text-xs text-[#808080]">
                        {appItem?.applicationDescription}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <CustomEmpty description="暂无应用" />
            )}
          </div>
        ))}
      </div>
    </>
  );
};
export default ApplicationListPage;
