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
  /**
   * 根据数据ID,数据表名,布局表名获取字段以及组件信息
   */
  getFormFieldAndComponent: (params?: any) => {
    return alovaInstance.Post(
      `/saas/customObjectData/getFormFieldAndLayoutData?id=${params.id}&formFiledDataTableName=${params.formFiledDataTableName}&formLayoutDataTableName=${params.formLayoutDataTableName}`
    );
  },
  /**
   * 更改单个数据信息
   */
  saveFormData: (params?: any) => {
    return alovaInstance.Post(
      `/saas/customObjectData/updateCustomObjectDataListByFilterConditionsWithBusinessLogic?caId=${params.caId}&tableName=${params.tableName}&excludeAppId=${params.excludeAppId}`,
      {
        customObjectData: params.customObjectData,
        operator: params.operator,
        noUpdateColumnName: params.noUpdateColumnName,
        filterConditionList: params.filterConditionList,
      }
    );
  },
};
export { applicationApi };
