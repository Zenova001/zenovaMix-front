import { applicationApi } from "@/api/methods/application";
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
    const userRBAC = initialState?.userRBAC;
    const res: any = await applicationApi.getApplicationInfo({
      page: 1,
      size: 25,
      hrupIdList: userRBAC.hrupIdArray,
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
          value: "1",
        },
      ],
    });
    setAppList(res?.list || []);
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
                key={item?.categoryId}
                className="hover:bg-[#E0EBFE] hover:text-[#2ea1ff] transition-all rounded-md cursor-pointer"
              >
                <div className="p-2 flex items-center justify-center gap-1">
                  <ToolOutlined />
                  <div className="text-center">{item?.categoryName}</div>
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
            key={item?.categoryId}
          >
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-2xl font-bold">{item?.categoryName}</h1>
              <Button size="small">查看更多</Button>
            </div>
            <div
              className="grid gap-8"
              style={{
                gridTemplateColumns: "repeat(3, 1fr)",
                gridTemplateRows: " repeat(auto, 1fr)",
              }}
            >
              {item?.applicationModuleList?.map((appItem: any) => (
                <Card
                  key={appItem?.appModuleId}
                  className=" cursor-pointer app-card"
                  onClick={() => {
                    const { protocol, hostname, port } = window.location;
                    window.open(
                      `${protocol}//${hostname}:${port}` +
                        "/sys/application/detail?appId=" +
                        appItem?.appModuleId
                    );
                  }}
                >
                  <img
                    src={
                      "https://iconfont.alicdn.com/p/illus/preview_image/oqJqoaLrXBXx/fd73a23b-573c-4ac5-ad04-1f038c5216fa.png"
                    }
                    alt={appItem?.appModuleName}
                    className="w-12 h-12 rounded-md"
                  />
                  <div className="text-sm font-medium">
                    {appItem?.appModuleName}
                    <p className="text-xs text-[#808080]">
                      房产中介行业高效客户管理
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
export default ApplicationListPage;
