const BasicComponentsList = [
  {
    label: "单选按钮",
    value: "custom_radio",
    icon: "nova-24radio",
  },
  {
    label: "输入框",
    value: "custom_input",
    icon: "nova-input",
  },
  {
    label: "密码框",
    value: "custom_inputPassword",
    icon: "nova-mimakuang",
  },
  {
    label: "文本框",
    value: "custom_inputTextarea",
    icon: "nova-wenbenyu",
  },
  {
    label: "数字输入框",
    value: "custom_inputNumber",
    icon: "nova-fuhao-shuzishurukuang",
  },
  {
    label: "金额输入框",
    value: "custom_inputMoney",
    icon: "nova-chongzhi",
  },
  {
    label: "日期时间",
    value: "custom_datePicker",
    icon: "nova-riqishijian_line",
  },
  {
    label: "日期区间",
    value: "custom_dateRangePicker",
    icon: "nova-riqiqujianshuru",
  },
  {
    label: "任意时间",
    value: "custom_dateTimePicker",
    icon: "nova-renyishijiandian",
  },
  {
    label: "下拉选择框",
    value: "custom_select",
    icon: "nova-xialaxuanzekuang",
  },
  {
    label: "复选框",
    value: "custom_checkBox",
    icon: "nova-fuxuankuangduoge",
  },
  {
    label: "级联选择器",
    value: "custom_cascader",
    icon: "nova-jilianxuanzeqi",
  },
  {
    label: "多表头",
    value: "custom_tableHeader",
    icon: "nova-a-duobiaotou15x",
  },
  {
    label: "明细表",
    value: "custom_detailedTable",
    icon: "nova-caigoufapiaomingxibiao",
  },
  {
    label: "地址本",
    value: "custom_addressBook",
    icon: "nova-tongxunlu",
  },

  {
    label: "步骤条",
    value: "custom_steps",
    icon: "nova-dagang-buzhoutiao_buzhoutiao",
  },
  {
    label: "评分",
    value: "custom_rate",
    icon: "nova-pingfen",
  },
  {
    label: "滑块",
    value: "custom_slider",
    icon: "nova-huakuai",
  },
  {
    label: "二维码",
    value: "custom_qrcode",
    icon: "nova-erweima",
  },
  {
    label: "条形码",
    value: "custom_barcode",
    icon: "nova-tiaoxingma",
  },
  {
    label: "地图PDA",
    value: "custom_map",
    icon: "nova-ditu",
  },
  {
    label: "上传",
    value: "custom_upload",
    icon: "nova-yunshangchuan",
  },
  {
    label: "按钮",
    value: "custom_button",
    icon: "nova-anniu1",
  },
  {
    label: "开关",
    value: "custom_switch",
    icon: "nova-kaiguan",
  },
  {
    label: "分割线",
    value: "custom_divider",
    icon: "nova-fengexian",
  },
  {
    label: "富文本",
    value: "custom_editor",
    icon: "nova-fuwenbenbianjiqi_ziti",
  },
  // {
  //   label: "标题",
  //   value: "custom_title",
  //   icon: "nova-biaotizhengwenqiehuan",
  // },
];

const ExtendedComponentsList = [
  {
    label: "模板导入",
    value: "custom_templateImport",
    icon: "nova-HTMLmoban",
  },
  {
    label: "对象选择",
    value: "custom_objectSelect",
    icon: "nova-duixiangxuanze",
  },
  {
    label: "关联对象",
    value: "custom_relationObjectSelect",
    icon: "nova-guanlianduixiang",
  },
];

const ContainerComponentsList = [
  {
    label: "页签容器",
    value: "custom_tabContainer",
    icon: "nova-yeqian",
  },
  {
    label: "卡片容器",
    value: "custom_cardContainer",
    icon: "nova-kapianrongqi",
  },
  {
    label: "表格容器",
    value: "custom_tableContainer",
    icon: "nova-biaoge",
  },
  {
    label: "栅格容器",
    value: "custom_gridContainer",
    icon: "nova-zhage",
  },
];

// 保持向后兼容，OtherComponentsList 作为 ContainerComponentsList 的别名
const OtherComponentsList = ContainerComponentsList;

export {
  BasicComponentsList,
  ExtendedComponentsList,
  ContainerComponentsList,
  OtherComponentsList,
};
