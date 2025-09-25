import { alovaInstance } from "@/api";

const applicationApi = {
  /**
   * 获取所有应用分类信息
   */
  getApplicationInfo: (params?: any) => {
    return alovaInstance.Post(
      `/saas/applicationModuleCategory/getApplicationModuleCategoryPageInfoByUuidAndFilterCondition?page=${params.page}&size=${params.size}`,
      params.filterConditionList
    );
  },
  /**
   * 根据ID获取应用详情
   */
  getApp: (params?: any) => {
    return alovaInstance.Get(
      `/saas/applicationModule/getApplicationModuleById`,
      { params }
    );
  },
  /**
   * 根据表单ID获取表单数据
   */
  getFormData: (params?: any) => {
    return alovaInstance.Post(
      `saas/customObjectData/getCustomObjectDataPageInfoByUuidAndFilterCondition?page=${params.page}&size=${params.size}&tableName=${params.tableName}`,
      params.filterConditionList
    );
  },
  /**
   * 根据表单ID获取表单新增布局信息
   */
  getFormLayout: (params?: any) => {
    return alovaInstance.Post(
      `/saas/customFormLayout/getCustomFormLayoutListByUuidAndRelatedFormIdAndHrupList?relatedFormId=${params.relatedFormId}`
    );
  },
};
export { applicationApi };
