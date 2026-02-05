import { fileAlovaInstance } from "@/api";
const objectApi = {
  /**
   * 根据id查询对象详情接口
   * @param params
   * @returns
   */
  getObjectDetailById: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/object/customObject/selectCustomObjectById",
      { params }
    );
  },
  /**
   * 新增对象
   */
  addObjectToApplication: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/customObject/insertCustomObjectOnCoApplicationByDTO",
      params
    );
  },
  /**
   * 删除对象
   */
  deleteObject: (params?: any) => {
    return fileAlovaInstance.Delete(
      "/api/restful/object/customObject/deleteCustomObjectById?id=" + params.id
    );
  },
  /**
   * 从应用删除对象接口
   */
  removeObjectFromApplication: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coApplication/deleteCustomObjectOnCoApplication?applicationId=" +
        params.applicationId,
      params?.customObjectDTO
    );
  },
  /**
   * 更新对象基础信息接口
   */
  updateObjectToApplication: (params?: any) => {
    return fileAlovaInstance.Put(
      "/api/restful/object/customObject/updateCustomObjectOnCoApplicationByDTO",
      params
    );
  },
  /**
   * 删除对象接口
   */
  deleteObjectToApplication: (params?: any) => {
    return fileAlovaInstance.Delete(
      "/api/restful/object/customObject/deleteCustomObjectOnCoApplicationByDTO",
      params
    );
  },
  /**
   * 获取对象视图列表接口
   */
  getObjectListToApplication: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/customObject/getCustomObjectPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 新增对象视图接口
   */
  addObjectViewToApplication: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coFormView/couFormViewAfterCoCreatedByDesignerDTO",
      params
    );
  },
  /**
   * 新增列表视图接口
   */
  addListViewToApplication: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coListView/couListViewAfterCoCreatedByDesignerDTO",
      params
    );
  },
  /**
   * 新增详情视图接口
   */
  addDetailViewToApplication: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coDetailView/couDetailViewAfterCoCreatedByDesignerDTO",
      params
    );
  },
  /**
   * 获取对象表单视图列表接口
   */
  getFormViewList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coFormView/getCoFormViewPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 获取对象列表视图接口
   */
  getListViewList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coListView/getCoListViewPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 获取对象详情视图列表接口
   */
  getDetailViewList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coDetailView/getCoDetailViewPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 删除表单视图接口
   */
  deleteFormViewToApplication: (params?: any) => {
    return fileAlovaInstance.Delete(
      "/api/restful/object/coFormView/deleteCoFormViewById?id=" + params.id
    );
  },
  /**
   * 删除列表视图接口
   */
  deleteListViewToApplication: (params?: any) => {
    return fileAlovaInstance.Delete(
      "/api/restful/object/coListView/deleteCoFormViewById?id=" + params.id
    );
  },
  /**
   * 删除详情视图接口
   */
  deleteDetailViewToApplication: (params?: any) => {
    return fileAlovaInstance.Delete(
      "/api/restful/object/coDetailView/deleteCoDetailViewById?id=" + params.id
    );
  },
  /**
   * 根据ID获取表单视图
   */
  getFormViewDetailById: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/object/coFormView/selectCoFormViewById",
      { params }
    );
  },
  /**
   * 根据ID获取列表视图
   */
  getListViewDetailById: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/object/coListView/selectCoListViewById",
      { params }
    );
  },
  /**
   * 根据ID获取对象数据列表接口
   */
  getObjectById: (params?: any) => {
    return fileAlovaInstance.Post(
      `/api/restful/object/customObject/getCustomObjectWithAssociatedDataById?coId=${params.coId}`,
      params.body
    );
  },
  /**
   * 获取对象实例接口
   */
  getObjectInstancePage: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coBaseInstance/getCbiPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 新增对象实例接口
   */
  addObjectInstance: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coBaseInstance/insertCoBaseInstance",
      params
    );
  },
  /**
   * 更新对象实例接口
   */
  updateObjectInstance: (params?: any) => {
    return fileAlovaInstance.Put(
      "/api/restful/object/coBaseInstance/updateCoBaseInstance",
      params
    );
  },
  /**
   * 删除对象实例接口
   */
  deleteObjectInstance: (params?: any) => {
    return fileAlovaInstance.Delete(
      "/api/restful/object/coBaseInstance/deleteCbiById?tableName=" +
        params.tableName +
        "&id=" +
        params.id
    );
  },
  /**
   * 根据id查找实例详细信息接口
   */
  getObjectInstanceDetailById: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/object/coBaseInstance/selectCbiById",
      { params }
    );
  },
  /**
   * 新增对象触发场景
   */
  addObjectTriggerScene: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/customTriggerScenario/insertCustomTriggerScenario",
      params
    );
  },
  /**
   * 更新对象触发场景接口
   */
  updateObjectTriggerScene: (params?: any) => {
    return fileAlovaInstance.Put(
      "/api/restful/object/customTriggerScenario/updateCustomTriggerScenario",
      params
    );
  },
  /**
   * 删除对象触发场景接口
   */
  deleteObjectTriggerScene: (params?: any) => {
    return fileAlovaInstance.Delete(
      "/api/restful/object/customTriggerScenario/deleteCustomTriggerScenarioById?id=" +
        params.id
    );
  },
  /**
   * 获取对象触发场景列表接口
   */
  getObjectTriggerSceneList: (params?: any) => {
    return fileAlovaInstance.Post(
      `/api/restful/object/customTriggerScenario/getCustomTriggerScenarioPageInfoByFilterConditions?page=${params.page}&size=${params.size}`,
      { filterConditionList: params.filterConditionList }
    );
  },
  /**
   * 获取对象触发动作列表接口
   */
  getObjectTriggerActionList: (params?: any) => {
    return fileAlovaInstance.Post(
      `/api/restful/object/coBaseAction/getCoBaseActionPageInfoByFilterConditions?page=${params.page}&size=${params.size}`,
      { filterConditionList: params.filterConditionList }
    );
  },
  /**
   * 新增对象触发动作接口
   */
  addObjectTriggerAction: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/coBaseAction/insertCoBaseAction",
      params
    );
  },
  /**
   * 获取关联对象实例列表接口
   * @param params.associatedObjectTable 关联对象表
   * @param params.associatedObjectCbiTagField 第一处锚定的字段
   * @param params.associatedObjectCbiTag 主对象ID+主对象表单视图ID+关联对象组件ID，以下划线隔开
   */
  getAssociatedCbiList: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/object/coBaseInstance/getAssociatedCbiList",
      { params }
    );
  },
  /**
   * 获取对象列表接口
   */
  getObjectList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/customObject/getCustomObjectPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 获取对象字段列表接口
   */
  getObjectFieldList: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/object/coField/getCoFieldListByCoId",
      { params }
    );
  },
};

// 导出单独的 API 方法以便直接引用
export const getAssociatedCbiList = objectApi.getAssociatedCbiList;
export const getObjectList = objectApi.getObjectList;
export const getObjectFieldList = objectApi.getObjectFieldList;

export default objectApi;
