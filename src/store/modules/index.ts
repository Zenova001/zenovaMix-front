export const models = {
  state: {
    tableId: "",
    isTried: false,
    promoterDrawer: false,
    flowPermission1: [],
    approverDrawer: false,
    approverConfig1: {},
    copyerDrawer: false,
    copyerConfig1: {},
    conditionDrawer: false,
    conditionsConfig1: {
      conditionNodes: [],
    },
  }, // 初始化状态
  reducers: {
    setTableId(status: any, payload: string) {
      return { ...status, tableId: payload };
    },
    setIsTried(status: any, payload: boolean) {
      return { ...status, isTried: payload };
    },
    setPromoter(status: any, payload: boolean) {
      return { ...status, promoterDrawer: payload };
    },
    setFlowPermission(status: any, payload: any[]) {
      return { ...status, flowPermission1: payload };
    },
    setApprover(status: any, payload: boolean) {
      return { ...status, approverDrawer: payload };
    },
    setApproverConfig(status: any, payload: any) {
      return { ...status, approverConfig1: payload };
    },
    setCopyer(status: any, payload: boolean) {
      return { ...status, copyerDrawer: payload };
    },
    setCopyerConfig(status: any, payload: any) {
      return { ...status, copyerConfig1: payload };
    },
    setCondition(status: any, payload: boolean) {
      return { ...status, conditionDrawer: payload };
    },
    setConditionsConfig(status: any, payload: any) {
      return { ...status, conditionsConfig1: payload };
    },
  },
};
