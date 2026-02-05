/**
 * 详情页设计器基础组件列表
 */
export const detailBasicComponents = [
  {
    label: "标题栏",
    value: "custom_title",
    icon: "nova-biaotikapian",
  },
  {
    label: "数据卡片",
    value: "custom_dataCard",
    icon: "nova-icon_shujukapian",
  },
  {
    label: "仪表盘",
    value: "custom_dashboard",
    icon: "nova-yibiaopan",
  },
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
];

/**
 * 详情页设计器扩展组件列表
 */
export const detailExtendedComponents = [
  {
    label: "关联对象",
    value: "custom_associatedObject",
    icon: "nova-guanlianduixiang",
  },
];

/**
 * 所有详情页组件列表
 */
export const allDetailComponents = [
  ...detailBasicComponents,
  ...detailExtendedComponents,
];
