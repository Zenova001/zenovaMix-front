import { v4 as uuidv4 } from "uuid";
import CustomDashboard from "../CustomDashboard";
import CustomDataCard from "../CustomDataCard";
import CustomList from "../CustomList";
import CustomTitle from "../CustomTitle";
const createListObj = (type: string) => {
  if (type === "custom_title") {
    const obj = {
      componentCategory: "list",
      componentId: uuidv4(),
      componentType: "custom_title",
      componentName: "标题",
      componentIcon: "nova-biaotikapian",
      componentLabel: "标题",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        span: 24,
        offset: 0,
        title: "",
        description: "",
        icon: "",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomTitle(obj);
  } else if (type === "custom_dataCard") {
    return new CustomDataCard({
      componentCategory: "list",
      componentId: uuidv4(),
      componentType: "custom_dataCard",
      componentName: "数据卡片",
      componentIcon: "nova-shujuqudong",
      componentLabel: "数据卡片",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        title: "数据卡片",
        span: 12,
        offset: 0,
        chartType: "tiny_area",
        prefix: "¥",
        footer: "日访问量",
        statisticValue: 1102893,
        tooltip: "",
        dataSource: "data",
        description: "展示数据趋势，帮助用户快速理解数据变化",
        chartConfig: {
          data: [
            { year: "1991", value: 3 },
            { year: "1992", value: 4 },
            { year: "1993", value: 3.5 },
            { year: "1994", value: 5 },
            { year: "1995", value: 4.9 },
            { year: "1996", value: 6 },
            { year: "1997", value: 7 },
            { year: "1998", value: 9 },
            { year: "1999", value: 13 },
          ],
          height: 92,
          xField: "year",
          yField: "value",
          style: {
            lineWidth: 2,
          },
        },
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    });
  } else if (type === "custom_list") {
    return new CustomList({
      componentCategory: "list",
      componentId: uuidv4(),
      componentType: "custom_list",
      componentName: "列表",
      componentIcon: "nova-biaoge",
      componentLabel: "列表",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        span: 24,
        offset: 0,
        defaultFormView: "",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    });
  } else if (type === "custom_dashboard") {
    return new CustomDashboard({
      componentCategory: "list",
      componentId: uuidv4(),
      componentType: "custom_dashboard",
      componentName: "仪表盘",
      componentIcon: "nova-yibiaopan",
      componentLabel: "仪表盘",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        span: 6,
        offset: 0,
        trend: "上升",
        title: "用户增长",
        value: "12345",
        prefix: "¥",
        color: "",
        bg: "",
        icon: "",
        data: {
          dataSource: "staticData",
          value: "12345",
        },
        redirection: {
          url: "",
          target: "_blank",
        },
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    });
  } else {
    return null;
  }
};

export default createListObj;
