import { alovaInstance, fileAlovaInstance } from "@/api";

const applicationApi = {
  /**
   * 获取所有应用分类信息(分页)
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
   * 获取应用列表
   */
  getApplicationAllList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coApplication/getCoApplicationListByFilterConditions",
      params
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
  /**
   * 新增应用
   */
  addApplication: (params?: any) => {
    return fileAlovaInstance.Post(
      `/api/restful/object/coApplication/insertCoApplicationByDTO`,
      params
    );
  },
  /**
   * 更新应用信息
   */
  updateApplication: (params?: any) => {
    return fileAlovaInstance.Put(
      "/api/restful/object/coApplication/updateCoApplicationByDTO",
      params
    );
  },
  /**
   * 删除应用
   */
  deleteApplication: (params?: any) => {
    return fileAlovaInstance.Delete(
      `/api/restful/object/coApplication/deleteCoApplicationById?id=${params.id}`
    );
  },
  /**
   * 获取所有应用信息(分页)
   */
  getApplicationInfoList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coApplication/getCoApplicationPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 获取应用信息
   */
  getApplicationInfoById: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/object/coApplication/selectCoApplicationById",
      { params }
    );
  },
};
const moduleApi = {
  /**
   * 新增应用模块信息
   */
  addApplicationModule: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coModule/insertCoModule",
      params
    );
  },
  /**
   * 获取所有应用模块信息
   */
  getApplicationModuleInfo: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coModule/getCoModulePageInfoByFilterConditions",
      params
    );
  },
  /**
   * 删除应用模块
   */
  deleteApplicationModule: (params?: any) => {
    return fileAlovaInstance.Delete(
      `/api/restful/object/coModule/deleteCoModuleById?id=${params.id}`
    );
  },
  /**
   * 更新应用模块信息
   */
  updateApplicationModule: (params?: any) => {
    return fileAlovaInstance.Put(
      "/api/restful/object/coModule/updateCoModule",
      params
    );
  },
};
export { applicationApi, moduleApi };
