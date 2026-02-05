import { useModel } from "@umijs/max";
import AssociatedObjectConfig from "./config/associatedObject";
import DashboardConfig from "./config/dashboard";
import DataCardConfig from "./config/dataCard";
import ListConfig from "./config/list";
import TitleConfig from "./config/title";

const configComponents: any = {
  custom_title: TitleConfig,
  custom_list: ListConfig,
  custom_dataCard: DataCardConfig,
  custom_dashboard: DashboardConfig,
  custom_associatedObject: AssociatedObjectConfig,
};

const Right = () => {
  const { selectedListComponent } = useModel("list");
  const ConfigComponent =
    configComponents[selectedListComponent?.componentType] || null;

  return (
    <div className="w-full h-full overflow-y-auto overflow-x-hidden">
      {selectedListComponent?.componentType ? (
        <ConfigComponent
          key={selectedListComponent?.componentId}
          component={selectedListComponent}
        />
      ) : (
        <div className="text-center h-full flex items-center justify-center text-gray-400">
          请点击选中设计器中的列表组件进行配置
        </div>
      )}
    </div>
  );
};

export default Right;
