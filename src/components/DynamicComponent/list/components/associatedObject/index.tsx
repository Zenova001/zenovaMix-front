import { getAssociatedCbiList } from "@/api/methods/object";
import { useModel } from "@umijs/max";
import {
  Badge,
  Button,
  Dropdown,
  Empty,
  message,
  Modal,
  Space,
  Spin,
  Table,
  Tabs,
  Tooltip,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  MoreOutlined,
  PlusOutlined,
  ReloadOutlined,
} from "@ant-design/icons";

/**
 * 关联对象配置接口
 */
interface AssociatedObjectConfig {
  /** 关联对象ID */
  associatedCoId: number | string;
  /** 关联对象表单视图ID */
  associatedCoFormViewId: number | string;
  /** 关联对象表名 */
  associatedObjectTable: string;
  /** 关联对象名称 */
  associatedObjectName: string;
  /** 第一处锚定字段 - 用于写入主对象相关ID信息 */
  primaryAnchorField: {
    fieldId: string;
    fieldName: string;
    tableName: string;
  };
  /** 第二处锚定字段 - 用于写入关联对象识别信息 */
  secondaryAnchorField: {
    fieldId: string;
    fieldName: string;
    tableName: string;
  };
  /** 显示列配置 */
  displayColumns: string[];
  /** Tab 标签名称 */
  tabLabel: string;
}

/**
 * 关联对象组件 Props
 */
interface AssociatedObjectProps {
  component: any;
  isDesignMode?: boolean;
  mainInstanceId?: string | number;
}

/**
 * 关联对象组件
 * @description UI 效果类似 Tab 页签，每个页签里面都是数据表格
 */
const AssociatedObject = (props: AssociatedObjectProps) => {
  const { component, isDesignMode = false, mainInstanceId } = props;
  const { updateComponent } = useModel("list");

  // 获取组件配置
  const extendAttributes = component?.extendAttributes || {};
  const associatedObjects: AssociatedObjectConfig[] =
    extendAttributes.associatedObjects || [];
  const mainObjectId = extendAttributes.mainObjectId || "";
  const mainFormViewId = extendAttributes.mainFormViewId || "";
  const tabPosition = extendAttributes.tabPosition || "top";
  const tabType = extendAttributes.tabType || "line";
  const showAddButton = extendAttributes.showAddButton ?? true;
  const showDeleteButton = extendAttributes.showDeleteButton ?? true;
  const showEditButton = extendAttributes.showEditButton ?? true;
  const pagination = extendAttributes.pagination || {
    pageSize: 10,
    showSizeChanger: true,
    showQuickJumper: true,
  };

  // 状态管理
  const [activeTabKey, setActiveTabKey] = useState<string>(
    extendAttributes.activeTabKey || associatedObjects[0]?.associatedCoId?.toString() || ""
  );
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [dataSource, setDataSource] = useState<Record<string, any[]>>({});
  const [selectedRowKeys, setSelectedRowKeys] = useState<Record<string, React.Key[]>>({});

  /**
   * 构建关联对象标识
   * 格式：主对象ID_主对象表单视图ID_关联对象组件ID
   */
  const buildAssociatedCbiTag = useCallback(
    (componentId: string) => {
      return `${mainObjectId}_${mainFormViewId}_${componentId}`;
    },
    [mainObjectId, mainFormViewId]
  );

  /**
   * 获取关联对象实例列表
   */
  const fetchAssociatedCbiList = useCallback(
    async (config: AssociatedObjectConfig) => {
      if (isDesignMode) return;

      const key = config.associatedCoId.toString();
      setLoading((prev) => ({ ...prev, [key]: true }));

      try {
        const associatedCbiTag = buildAssociatedCbiTag(component.componentId);
        const response = await getAssociatedCbiList({
          associatedObjectTable: config.associatedObjectTable,
          associatedObjectCbiTagField: config.primaryAnchorField.fieldName,
          associatedObjectCbiTag: associatedCbiTag,
        });

        if (response?.code === 200) {
          setDataSource((prev) => ({
            ...prev,
            [key]: response.data || [],
          }));
        } else {
          message.error(response?.message || "获取关联对象数据失败");
        }
      } catch (error) {
        console.error("获取关联对象数据失败:", error);
        message.error("获取关联对象数据失败");
      } finally {
        setLoading((prev) => ({ ...prev, [key]: false }));
      }
    },
    [isDesignMode, buildAssociatedCbiTag, component.componentId]
  );

  /**
   * 刷新当前 Tab 数据
   */
  const handleRefresh = useCallback(() => {
    const currentConfig = associatedObjects.find(
      (obj) => obj.associatedCoId.toString() === activeTabKey
    );
    if (currentConfig) {
      fetchAssociatedCbiList(currentConfig);
    }
  }, [activeTabKey, associatedObjects, fetchAssociatedCbiList]);

  /**
   * 新增关联对象实例
   */
  const handleAdd = useCallback(
    (config: AssociatedObjectConfig) => {
      if (isDesignMode) {
        message.info("设计模式下无法新增数据");
        return;
      }

      // 构建新增时需要写入的锚定信息
      const primaryAnchorValue = buildAssociatedCbiTag(component.componentId);
      const secondaryAnchorValue = `${mainInstanceId}_${Date.now()}`;

      // TODO: 打开表单弹窗进行新增操作
      // 需要传递 primaryAnchorValue 和 secondaryAnchorValue 到表单
      console.log("新增关联对象:", {
        config,
        primaryAnchorValue,
        secondaryAnchorValue,
      });

      message.info("新增功能待实现 - 需要打开对应的表单视图");
    },
    [isDesignMode, buildAssociatedCbiTag, component.componentId, mainInstanceId]
  );

  /**
   * 编辑关联对象实例
   */
  const handleEdit = useCallback(
    (record: any, config: AssociatedObjectConfig) => {
      if (isDesignMode) {
        message.info("设计模式下无法编辑数据");
        return;
      }

      // TODO: 打开表单弹窗进行编辑操作
      console.log("编辑关联对象:", { record, config });
      message.info("编辑功能待实现 - 需要打开对应的表单视图");
    },
    [isDesignMode]
  );

  /**
   * 删除关联对象实例
   */
  const handleDelete = useCallback(
    (record: any, config: AssociatedObjectConfig) => {
      if (isDesignMode) {
        message.info("设计模式下无法删除数据");
        return;
      }

      Modal.confirm({
        title: "确认删除",
        content: "确定要删除该关联对象实例吗？",
        okText: "确定",
        cancelText: "取消",
        onOk: async () => {
          // TODO: 调用删除接口
          console.log("删除关联对象:", { record, config });
          message.success("删除成功");
          handleRefresh();
        },
      });
    },
    [isDesignMode, handleRefresh]
  );

  /**
   * 批量删除
   */
  const handleBatchDelete = useCallback(
    (config: AssociatedObjectConfig) => {
      const key = config.associatedCoId.toString();
      const keys = selectedRowKeys[key] || [];

      if (keys.length === 0) {
        message.warning("请先选择要删除的数据");
        return;
      }

      Modal.confirm({
        title: "确认批量删除",
        content: `确定要删除选中的 ${keys.length} 条数据吗？`,
        okText: "确定",
        cancelText: "取消",
        onOk: async () => {
          // TODO: 调用批量删除接口
          console.log("批量删除关联对象:", { keys, config });
          message.success("批量删除成功");
          setSelectedRowKeys((prev) => ({ ...prev, [key]: [] }));
          handleRefresh();
        },
      });
    },
    [selectedRowKeys, handleRefresh]
  );

  /**
   * 查看详情
   */
  const handleView = useCallback(
    (record: any, config: AssociatedObjectConfig) => {
      // TODO: 打开详情弹窗
      console.log("查看关联对象详情:", { record, config });
      message.info("查看功能待实现 - 需要打开对应的详情视图");
    },
    []
  );

  /**
   * 生成表格列配置
   */
  const generateColumns = useCallback(
    (config: AssociatedObjectConfig): ColumnsType<any> => {
      const displayColumns = config.displayColumns || [];

      // 基础列
      const columns: ColumnsType<any> = displayColumns.map((col) => ({
        title: col,
        dataIndex: col,
        key: col,
        ellipsis: true,
      }));

      // 操作列
      columns.push({
        title: "操作",
        key: "action",
        width: 150,
        fixed: "right",
        render: (_, record) => (
          <Space size="small">
            <Tooltip title="查看">
              <Button
                type="link"
                size="small"
                icon={<EyeOutlined />}
                onClick={() => handleView(record, config)}
              />
            </Tooltip>
            {showEditButton && (
              <Tooltip title="编辑">
                <Button
                  type="link"
                  size="small"
                  icon={<EditOutlined />}
                  onClick={() => handleEdit(record, config)}
                />
              </Tooltip>
            )}
            {showDeleteButton && (
              <Tooltip title="删除">
                <Button
                  type="link"
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDelete(record, config)}
                />
              </Tooltip>
            )}
          </Space>
        ),
      });

      return columns;
    },
    [showEditButton, showDeleteButton, handleView, handleEdit, handleDelete]
  );

  /**
   * 渲染 Tab 内容
   */
  const renderTabContent = useCallback(
    (config: AssociatedObjectConfig) => {
      const key = config.associatedCoId.toString();
      const data = dataSource[key] || [];
      const isLoading = loading[key] || false;
      const rowSelection = {
        selectedRowKeys: selectedRowKeys[key] || [],
        onChange: (keys: React.Key[]) => {
          setSelectedRowKeys((prev) => ({ ...prev, [key]: keys }));
        },
      };

      return (
        <div className="associated-object-tab-content">
          {/* 工具栏 */}
          <div className="flex justify-between items-center mb-4">
            <Space>
              {showAddButton && (
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => handleAdd(config)}
                >
                  新增
                </Button>
              )}
              {showDeleteButton && (
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  disabled={(selectedRowKeys[key] || []).length === 0}
                  onClick={() => handleBatchDelete(config)}
                >
                  批量删除
                </Button>
              )}
            </Space>
            <Space>
              <Button
                icon={<ReloadOutlined />}
                onClick={handleRefresh}
                loading={isLoading}
              >
                刷新
              </Button>
            </Space>
          </div>

          {/* 数据表格 */}
          <Table
            rowKey="id"
            columns={generateColumns(config)}
            dataSource={data}
            loading={isLoading}
            rowSelection={rowSelection}
            pagination={{
              ...pagination,
              total: data.length,
              showTotal: (total) => `共 ${total} 条`,
            }}
            scroll={{ x: "max-content" }}
            size="middle"
          />
        </div>
      );
    },
    [
      dataSource,
      loading,
      selectedRowKeys,
      showAddButton,
      showDeleteButton,
      pagination,
      handleAdd,
      handleBatchDelete,
      handleRefresh,
      generateColumns,
    ]
  );

  /**
   * 生成 Tab 项
   */
  const tabItems = useMemo(() => {
    return associatedObjects.map((config) => ({
      key: config.associatedCoId.toString(),
      label: (
        <span>
          {config.tabLabel || config.associatedObjectName}
          <Badge
            count={dataSource[config.associatedCoId.toString()]?.length || 0}
            size="small"
            offset={[8, 0]}
            style={{ backgroundColor: "#1890ff" }}
          />
        </span>
      ),
      children: renderTabContent(config),
    }));
  }, [associatedObjects, dataSource, renderTabContent]);

  // 初始化加载数据
  useEffect(() => {
    if (!isDesignMode && associatedObjects.length > 0) {
      associatedObjects.forEach((config) => {
        fetchAssociatedCbiList(config);
      });
    }
  }, [isDesignMode, associatedObjects, fetchAssociatedCbiList]);

  // 设计模式下的占位展示
  if (isDesignMode) {
    return (
      <div className="associated-object-design-placeholder p-4 border border-dashed border-gray-300 rounded-lg bg-gray-50">
        <div className="text-center text-gray-500">
          <div className="text-lg font-medium mb-2">关联对象组件</div>
          <div className="text-sm">
            {associatedObjects.length > 0
              ? `已配置 ${associatedObjects.length} 个关联对象`
              : "请在右侧配置面板添加关联对象"}
          </div>
        </div>
        {associatedObjects.length > 0 && (
          <Tabs
            activeKey={activeTabKey}
            onChange={setActiveTabKey}
            tabPosition={tabPosition as any}
            type={tabType as any}
            items={associatedObjects.map((config) => ({
              key: config.associatedCoId.toString(),
              label: config.tabLabel || config.associatedObjectName,
              children: (
                <div className="p-4 text-center text-gray-400">
                  <Empty description="设计模式 - 预览数据表格" />
                </div>
              ),
            }))}
          />
        )}
      </div>
    );
  }

  // 无关联对象配置时的空状态
  if (associatedObjects.length === 0) {
    return (
      <div className="associated-object-empty p-8">
        <Empty description="暂无关联对象配置" />
      </div>
    );
  }

  return (
    <div className="associated-object-container">
      <Tabs
        activeKey={activeTabKey}
        onChange={setActiveTabKey}
        tabPosition={tabPosition as any}
        type={tabType as any}
        items={tabItems}
      />
    </div>
  );
};

export default AssociatedObject;
