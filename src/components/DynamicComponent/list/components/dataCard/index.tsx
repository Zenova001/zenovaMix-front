import { Liquid, Pie, Tiny } from "@ant-design/charts";
import { StatisticCard } from "@ant-design/pro-components";
const chartComponentMap: Record<string, any> = {
  tiny_line: (props: any) => <Tiny.Line {...props} />,
  tiny_area: (props: any) => <Tiny.Area {...props} />,
  tiny_column: (props: any) => <Tiny.Column {...props} />,
  liquid: (props: any) => <Liquid {...props} />,
  pie: (props: any) => <Pie {...props} />,
};
const DataCard = ({ component }: any) => {
  const ChartComponent =
    chartComponentMap[component?.componentSetting?.chartType || "line"];
  const config = component?.componentSetting?.chartConfig || {};
  return (
    <StatisticCard
      className="data-card"
      title={component?.componentSetting?.title || ""}
      headerBordered
      chart={<ChartComponent {...config} />}
      tooltip={component?.componentSetting?.tooltip || ""}
      statistic={{
        value: component?.componentSetting?.statisticValue || 0,
        prefix: component?.componentSetting?.prefix || "",
        description: (
          <p className="text-xs text-gray-500">
            {component?.componentSetting?.description || ""}
          </p>
        ),
      }}
      footer={
        <p className="text-sm text-gray-500">
          {component?.componentSetting?.footer || ""}
        </p>
      }
    ></StatisticCard>
  );
};
export default DataCard;
