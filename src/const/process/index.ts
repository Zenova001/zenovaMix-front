export const bgColors: any = {
  start: "50,205,50",
  approval: "87, 106, 149",
  cc: "255, 148, 62",
  robot: "50, 150, 250",
  end: "255, 0, 0",
};

export let placeholderList = ["发起人", "审核人", "抄送人"];

export let setTypes = [
  { value: 1, label: "指定成员" },
  { value: 2, label: "主管" },
  { value: 4, label: "发起人自选" },
  { value: 5, label: "发起人自己" },
  { value: 7, label: "连续多级主管" },
];

export let selectModes = [
  { value: 1, label: "选一个人" },
  { value: 2, label: "选多个人" },
];

export let selectRanges = [
  { value: 1, label: "全公司" },
  { value: 2, label: "指定成员" },
  { value: 3, label: "指定角色" },
];

export let optTypes = [
  { value: "1", label: "小于" },
  { value: "2", label: "大于" },
  { value: "3", label: "小于等于" },
  { value: "4", label: "等于" },
  { value: "5", label: "大于等于" },
  { value: "6", label: "介于两个数之间" },
];

export let opt1s = [
  { value: "<", label: "<" },
  { value: "≤", label: "≤" },
];

export let stateMap: any = {
  "00": "处理中",
  "01": "驳回",
  "02": "废弃",
  "03": "更换处理人",
  "04": "流程启动",
  "05": "流程结束",
  "06": "流程异常",
  "07": "草稿",
};

export let APPROVAL_OPRATION = [
  { value: "agree", label: "同意" },
  { value: "reject", label: "驳回" },
  { value: "read", label: "已读" },
  { value: "replaceHandler", label: "更换处理人" },
  { value: "addSignature", label: "加签" },
  { value: "abandoned", label: "废弃" },
  { value: "nodeBefore", label: "节点前" },
  { value: "nodeAfter", label: "节点后" },
];
