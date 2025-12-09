import { applicationApi } from "@/api/methods/application";
import { history, useActivate, useLocation, useParams } from "@umijs/max";
import { ErrorBlock, SideBar, TreeSelect } from "antd-mobile";
import { useEffect, useMemo, useState } from "react";
import "./index.less";

// 类型定义规范化（避免 any 泛滥）
interface ObjectGroupNode {
  id: string | number;
  formName: string;
  formFieldDataTable?: string;
  isGroup?: boolean;
  hover?: boolean;
  children?: ObjectGroupNode[];
  icon?: string;
  title?: string;
  key?: string | number;
}

interface AppInfo {
  objectGroupInfo?: ObjectGroupNode[];
  [key: string]: any; // 其他应用信息字段
}

const MobileHome = () => {
  // 1. 路由参数解析（抽离成独立变量，提升可读性）
  const { search } = useLocation();
  const { uiType } = useParams<{ uiType: string }>(); // 泛型约束参数类型
  const appId = useMemo(
    () => new URLSearchParams(search).get("appId"),
    [search]
  ); // 缓存解析结果

  // 2. 状态管理（规范类型，避免 any）
  const [treeData, setTreeData] = useState<ObjectGroupNode[]>([]);
  const [appInfo, setAppInfo] = useState<AppInfo>({});
  const [sideBarKey, setSideBarKey] = useState<string | null>(null);

  // 3. 树形数据格式化（使用 useMemo 缓存转换结果，避免重复计算）
  const formatTreeData = useMemo(
    () =>
      (rawData: ObjectGroupNode[] = []) => {
        const transformNode = (node: ObjectGroupNode): ObjectGroupNode => {
          const { icon, ...restNode } = node;
          return {
            title: restNode?.formName,
            key: restNode.id,
            ...restNode,
            children: restNode.children?.map(transformNode) || [],
          };
        };
        return rawData.map(transformNode);
      },
    []
  );

  // 4. 获取应用信息（抽离为独立函数，增加错误处理）
  const getAppInfo = async () => {
    if (!appId) return;
    try {
      const res: any = await applicationApi.getApp({ appModuleId: appId });
      setAppInfo(res?.data || {});
      const formattedData = formatTreeData(res?.data?.objectGroupInfo || []);
      setTreeData(formattedData);
      // 首次加载默认选中第一个节点
      if (formattedData.length && !sideBarKey) {
        setSideBarKey(formattedData[0].id as string);
      }
    } catch (error) {
      console.error("获取应用信息失败：", error);
      setTreeData([]); // 异常时清空数据，避免渲染报错
    }
  };

  // 5. 缓存激活时刷新数据（解决缓存后数据不更新问题）
  useActivate(() => {
    if (appId) getAppInfo();
  });

  // 6. 初始加载 + appId 变化时重新请求
  useEffect(() => {
    getAppInfo();
  }, [appId, formatTreeData]);

  // 7. 过滤当前激活的侧边栏节点（避免循环中重复判断）
  const activeSideBarItem = useMemo(
    () => treeData.find((item) => item.id === sideBarKey),
    [treeData, sideBarKey]
  );

  return (
    // KeepAlive 精准包裹（仅缓存核心内容，避免无效嵌套）
    <div className="flex h-full mobile-form-box">
      {/* 侧边栏（优化循环逻辑，避免冗余渲染） */}
      <div>
        <SideBar
          activeKey={sideBarKey}
          onChange={(key) => setSideBarKey(key as string)}
        >
          {treeData.map((item) => (
            <SideBar.Item key={item.id} title={item.formName} />
          ))}
        </SideBar>
      </div>

      {/* 右侧内容区（优化渲染逻辑，避免多次循环） */}
      <div className="w-full bg-white">
        {activeSideBarItem ? (
          <div className="h-full overflow-auto">
            {activeSideBarItem.children?.length ? (
              <TreeSelect
                fieldNames={{
                  label: "formName",
                  value: "id",
                  children: "children",
                }}
                onChange={(value, ext) => {
                  if (!value || !ext?.options?.[0]?.formFieldDataTable) return;
                  history.push(
                    `/home/${uiType}/mobile/data?appId=${appId}&formId=${value}&tableName=${ext.options[0].formFieldDataTable}`
                  );
                }}
                options={activeSideBarItem.children}
              />
            ) : (
              <ErrorBlock
                status="empty"
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              />
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <ErrorBlock status="empty" />
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileHome;
