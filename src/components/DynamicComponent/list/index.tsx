import MyIcon from "@/components/MyIcon";
import { useModel } from "@umijs/max";
import { Tooltip } from "antd";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Dashboard from "./components/dashboard";
import DataCard from "./components/dataCard";
import ListData from "./components/listData";
import Title from "./components/title";
import "./index.less";
const componentMapMobile: any = {};
const componentMapPC: any = {
  custom_title: ({ component }: any) => <Title component={component} />,
  custom_dataCard: ({ component }: any) => <DataCard component={component} />,
  custom_list: ({ component }: any) => <ListData component={component} />,
  custom_dashboard: ({ component }: any) => <Dashboard component={component} />,
};
const ListDynamicComponent = ({ component }: any) => {
  const {
    listDesign,
    removeListComponent,
    addListComponent,
    selectedListComponent,
    setSelectedListComponent,
  } = useModel("list");
  const [hoverItem, setHoverItem] = useState<null | any>(null);
  const Component =
    listDesign === "phone" && component?.componentType
      ? componentMapMobile[component?.componentType]
      : componentMapPC[component?.componentType];
  if (!Component) {
    return <div>未知组件类型: {component?.componentType}</div>;
  }
  return (
    <div
      className={`${
        listDesign === "phone" ? "" : "p-3"
      } pointer-events-auto cursor-pointer border-2 transition-all border-dashed ${
        (hoverItem?.componentId || selectedListComponent?.componentId) ===
        component?.componentId
          ? "border-blue-500"
          : "border-transparent"
      }`}
      onMouseEnter={() => setHoverItem(component)}
      onMouseLeave={() => setHoverItem(null)}
      onClick={() => setSelectedListComponent(component)}
    >
      <Component component={component} />
      {(hoverItem?.componentId || selectedListComponent?.componentId) ===
        component?.componentId && (
        <div className="absolute bottom-0 p-1 right-0 translate-y-1/2">
          <div className="flex gap-1 items-center justify-end">
            {/* 复制 */}
            <Tooltip placement="bottom" title="复制">
              <div
                className="bg-white shadow-md rounded-full p-1 flex items-center cursor-pointer justify-center"
                onClick={(e: any) => {
                  e.stopPropagation();
                  addListComponent({ ...component, componentId: uuidv4() });
                }}
              >
                <MyIcon iconName="nova-fuzhi" />
              </div>
            </Tooltip>
            {/* 删除 */}
            <Tooltip placement="bottom" title="删除">
              <div
                className="bg-white shadow-md rounded-full p-1 flex items-center cursor-pointer justify-center"
                onClick={(e: any) => {
                  e.stopPropagation();
                  removeListComponent(component?.componentId);
                }}
              >
                <MyIcon iconName="nova-shanchu" color="red" />
              </div>
            </Tooltip>
          </div>
        </div>
      )}
    </div>
  );
};
export default ListDynamicComponent;
