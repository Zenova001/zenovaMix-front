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
   * 新增对象视图
   */
  addObjectToApplication: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/object/customObject/insertCustomObjectOnCoApplicationByDTO",
      params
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
   * 删除对象视图接口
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
};
export default objectApi;
