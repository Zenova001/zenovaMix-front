import { useModel } from "@umijs/max";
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
  const { listDesign } = useModel("list");
  const Component =
    listDesign === "phone" && component?.componentType
      ? componentMapMobile[component?.componentType]
      : componentMapPC[component?.componentType];
  if (!Component) {
    return <div>未知组件类型: {component?.componentType}</div>;
  }
  return <Component component={component} />;
};
export default ListDynamicComponent;
