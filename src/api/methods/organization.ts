import { fileAlovaInstance } from "@/api";
const OrganizationApi = {
  /**
   * 获取组织人员分页列表
   */
  getPeoplePageList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/uaa/systemUser/getSystemUserPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 添加组织人员
   */
  addPeople: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/uaa/systemUser/insertSystemUser",
      params
    );
  },
  /**
   * 更新组织人员
   */
  updatePeople: (params?: any) => {
    return fileAlovaInstance.Put(
      "/api/restful/uaa/systemUser/updateSystemUser",
      params
    );
  },
  /**
   * 获取组织人员层级关系
   */
  getHierarchy: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/uaa/systemHierarchyContainer/getAllSystemHierarchyContainer",
      { params }
    );
  },
  /**
   * 获取组织权限分页列表
   */
  getPermissionPageList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/uaa/systemPermission/getSystemPermissionPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 添加组织权限
   */
  addPermission: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/uaa/systemPermission/insertSystemPermission",
      params
    );
  },
  /**
   * 更新组织权限
   */
  updatePermission: (params?: any) => {
    return fileAlovaInstance.Put(
      "/api/restful/uaa/systemPermission/updateSystemPermission",
      params
    );
  },
  /**
   * 删除组织权限
   */
  deletePermission: (params?: any) => {
    return fileAlovaInstance.Delete(
      "/api/restful/uaa/systemPermission/deleteSystemPermissionById?id=" +
        params.id
    );
  },
  /**
   * 获取组织类别分页列表
   */
  getCategoryPageList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/uaa/hrupSimpleCategory/getHrupSimpleCategoryPageInfoByFilterConditions",
      params
    );
  },
  /**
   * 添加组织类别
   */
  addCategory: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/uaa/hrupSimpleCategory/insertHrupSimpleCategory",
      params
    );
  },
  /**
   * 更新组织类别
   */
  updateCategory: (params?: any) => {
    return fileAlovaInstance.Put(
      "/api/restful/uaa/hrupSimpleCategory/updateHrupSimpleCategory",
      params
    );
  },
  /**
   * 获取所有组织类别(根据类别划分)
   */
  getCategoryList: (params?: any) => {
    return fileAlovaInstance.Get(
      "/api/restful/uaa/hrupSimpleCategory/getHrupSimpleCategoryListByHrupType",
      {
        params,
      }
    );
  },
  /**
   * 获取组织角色分页列表
   */
  getRolePageList: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/uaa/systemRole/getSystemRolePageInfoByFilterConditions",
      params
    );
  },
  /**
   * 添加组织角色
   */
  addRole: (params?: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/uaa/systemRole/insertSystemRole",
      params
    );
  },

  /**
   * 更新组织角色
   */
  updateRole: (params?: any) => {
    return fileAlovaInstance.Put(
      "/api/restful/uaa/systemRole/updateSystemRole",
      params
    );
  },
  /**
   * 删除组织角色
   */
  deleteRole: (params?: any) => {
    return fileAlovaInstance.Delete(
      "/api/restful/uaa/systemRole/deleteSystemRoleById?id=" + params.id
    );
  },
};
export default OrganizationApi;
