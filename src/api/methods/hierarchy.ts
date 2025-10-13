import { alovaInstance } from "@/api";

const HierarchyApi = {
  /**
   * 根据ID获取所有HRUP-MainUser
   */
  getAllHRUPInfoOfMainUserListByTenantId: (params?: any) => {
    return alovaInstance.Post(
      "/saas/mainUser/getAllHRUPInfoOfMainUserListByTenantId",
      params
    );
  },
  /**
   * 获取所有主组织架构层级
   */
  getAllMainHierarchyContainer: (params?: any) => {
    return alovaInstance.Get(
      "/saas/mainHierarchyContainer/getAllMainHierarchyContainer",
      params
    );
  },
  /**
   * 根据层级ID获取所有用户
   */
  getAllMainUserListByMainHierarchyContainerId: (params?: any) => {
    return alovaInstance.Post(
      "/saas/mainUser/getMainUserListByUuidAndHierarchyId?hierarchyId=" +
        params,
      params
    );
  },
  /**
   * 根据主组织架构层级ID获取所有用户
   */
  getMainUserPageInfoByUuidAndFilterCondition: (params?: any) => {
    return alovaInstance.Post(
      `/saas/mainUser/getMainUserPageInfoByUuidAndFilterCondition?page=${params.page}&size=${params.size}`,
      params.filterCondition
    );
  },
};
export { HierarchyApi };
