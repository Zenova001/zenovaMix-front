import { getObjectList, getObjectFieldList } from "@/api/methods/object";
import {
  ProForm,
  ProFormDigit,
  ProFormSelect,
  ProFormSegmented,
  ProFormSwitch,
  ProFormText,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import {
  Button,
  Card,
  Collapse,
  Divider,
  Empty,
  Form,
  Input,
  message,
  Modal,
  Popconfirm,
  Select,
  Space,
  Table,
  Tag,
} from "antd";
import { useCallback, useEffect, useState } from "react";
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { v4 as uuidv4 } from "uuid";

/**
 * 关联对象配置接口
 */
interface AssociatedObjectConfig {
  id: string;
  associatedCoId: number | string;
  associatedCoFormViewId: number | string;
  associatedObjectTable: string;
  associatedObjectName: string;
  primaryAnchorField: {
    fieldId: string;
    fieldName: string;
    tableName: string;
  };
  secondaryAnchorField: {
    fieldId: string;
    fieldName: string;
    tableName: string;
  };
  displayColumns: string[];
  tabLabel: string;
}

/**
 * 关联对象组件配置面板
 * @description 用于配置关联对象的锚定字段、显示列等
 */
const AssociatedObjectConfig = ({ component }: any) => {
  const { updateComponent } = useModel("list");
  const [form] = Form.useForm();

  // 状态管理
  const [objectList, setObjectList] = useState<any[]>([]);
  const [fieldList, setFieldList] = useState<Record<string, any[]>>({});
  const [formViewList, setFormViewList] = useState<Record<string, any[]>>({});
  const [modalVisible, setModalVisible] = useState(false);
  const [editingConfig, setEditingConfig] = useState<AssociatedObjectConfig | null>(null);
  const [loading, setLoading] = useState(false);

  // 获取当前关联对象配置列表
  const associatedObjects: AssociatedObjectConfig[] =
    component?.extendAttributes?.associatedObjects || [];

  /**
   * 更新扩展属性
   */
  const updateExtendAttributes = useCallback(
    (key: string, value: any) => {
      updateComponent({
        ...component,
        extendAttributes: {
          ...component.extendAttributes,
          [key]: value,
        },
      });
    },
    [component, updateComponent]
  );

  /**
   * 更新组件设置
   */
  const updateComponentSetting = useCallback(
    (key: string, value: any) => {
      updateComponent({
        ...component,
        componentSetting: {
          ...component.componentSetting,
          [key]: value,
        },
      });
    },
    [component, updateComponent]
  );

  /**
   * 获取对象列表
   */
  const fetchObjectList = useCallback(async () => {
    try {
      const response = await getObjectList({});
      if (response?.code === 200) {
        setObjectList(response.data || []);
      }
    } catch (error) {
      console.error("获取对象列表失败:", error);
    }
  }, []);

  /**
   * 获取对象字段列表
   */
  const fetchFieldList = useCallback(async (objectId: string) => {
    if (fieldList[objectId]) return;

    try {
      const response = await getObjectFieldList({ objectId });
      if (response?.code === 200) {
        setFieldList((prev) => ({
          ...prev,
          [objectId]: response.data || [],
        }));
      }
    } catch (error) {
      console.error("获取字段列表失败:", error);
    }
  }, [fieldList]);

  /**
   * 打开新增/编辑弹窗
   */
  const openModal = useCallback((config?: AssociatedObjectConfig) => {
    setEditingConfig(config || null);
    if (config) {
      form.setFieldsValue(config);
      // 加载对应对象的字段列表
      if (config.associatedCoId) {
        fetchFieldList(config.associatedCoId.toString());
      }
    } else {
      form.resetFields();
    }
    setModalVisible(true);
  }, [form, fetchFieldList]);

  /**
   * 关闭弹窗
   */
  const closeModal = useCallback(() => {
    setModalVisible(false);
    setEditingConfig(null);
    form.resetFields();
  }, [form]);

  /**
   * 保存关联对象配置
   */
  const handleSave = useCallback(async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const newConfig: AssociatedObjectConfig = {
        id: editingConfig?.id || uuidv4(),
        associatedCoId: values.associatedCoId,
        associatedCoFormViewId: values.associatedCoFormViewId,
        associatedObjectTable: values.associatedObjectTable,
        associatedObjectName: values.associatedObjectName,
        primaryAnchorField: {
          fieldId: values.primaryAnchorFieldId,
          fieldName: values.primaryAnchorFieldName,
          tableName: values.associatedObjectTable,
        },
        secondaryAnchorField: {
          fieldId: values.secondaryAnchorFieldId,
          fieldName: values.secondaryAnchorFieldName,
          tableName: values.associatedObjectTable,
        },
        displayColumns: values.displayColumns || [],
        tabLabel: values.tabLabel,
      };

      let newAssociatedObjects: AssociatedObjectConfig[];
      if (editingConfig) {
        // 编辑模式
        newAssociatedObjects = associatedObjects.map((obj) =>
          obj.id === editingConfig.id ? newConfig : obj
        );
      } else {
        // 新增模式
        newAssociatedObjects = [...associatedObjects, newConfig];
      }

      updateExtendAttributes("associatedObjects", newAssociatedObjects);
      message.success(editingConfig ? "编辑成功" : "新增成功");
      closeModal();
    } catch (error) {
      console.error("保存失败:", error);
    } finally {
      setLoading(false);
    }
  }, [form, editingConfig, associatedObjects, updateExtendAttributes, closeModal]);

  /**
   * 删除关联对象配置
   */
  const handleDelete = useCallback(
    (id: string) => {
      const newAssociatedObjects = associatedObjects.filter((obj) => obj.id !== id);
      updateExtendAttributes("associatedObjects", newAssociatedObjects);
      message.success("删除成功");
    },
    [associatedObjects, updateExtendAttributes]
  );

  /**
   * 对象选择变化时
   */
  const handleObjectChange = useCallback(
    (objectId: string) => {
      const selectedObject = objectList.find((obj) => obj.id === objectId);
      if (selectedObject) {
        form.setFieldsValue({
          associatedObjectTable: selectedObject.tableName,
          associatedObjectName: selectedObject.objectName,
        });
        fetchFieldList(objectId);
      }
    },
    [objectList, form, fetchFieldList]
  );

  // 初始化加载对象列表
  useEffect(() => {
    fetchObjectList();
  }, [fetchObjectList]);

  // 表格列定义
  const columns = [
    {
      title: "关联对象",
      dataIndex: "associatedObjectName",
      key: "associatedObjectName",
      ellipsis: true,
    },
    {
      title: "Tab 标签",
      dataIndex: "tabLabel",
      key: "tabLabel",
      ellipsis: true,
    },
    {
      title: "操作",
      key: "action",
      width: 100,
      render: (_: any, record: AssociatedObjectConfig) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => openModal(record)}
          />
          <Popconfirm
            title="确定删除该关联对象配置吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="py-2 px-4">
      <h3 className="font-bold title mb-2">基础配置</h3>
      <ProForm submitter={false} layout="vertical">
        {/* 宽度配置 */}
        <ProFormSegmented
          request={async () => [
            { label: "1/4", value: 6 },
            { label: "1/3", value: 8 },
            { label: "1/2", value: 12 },
            { label: "2/3", value: 16 },
            { label: "3/4", value: 18 },
            { label: "1", value: 24 },
          ]}
          fieldProps={{
            onChange: (value: any) => {
              updateComponentSetting("span", value);
            },
            block: true,
          }}
          initialValue={component?.componentSetting?.span || 24}
          name="span"
          label="宽度（占比）"
        />

        <Divider>Tab 配置</Divider>

        {/* Tab 位置 */}
        <ProFormSegmented
          request={async () => [
            { label: "顶部", value: "top" },
            { label: "底部", value: "bottom" },
            { label: "左侧", value: "left" },
            { label: "右侧", value: "right" },
          ]}
          fieldProps={{
            onChange: (value: any) => {
              updateExtendAttributes("tabPosition", value);
            },
            block: true,
          }}
          initialValue={component?.extendAttributes?.tabPosition || "top"}
          name="tabPosition"
          label="Tab 位置"
        />

        {/* Tab 类型 */}
        <ProFormSegmented
          request={async () => [
            { label: "线条", value: "line" },
            { label: "卡片", value: "card" },
          ]}
          fieldProps={{
            onChange: (value: any) => {
              updateExtendAttributes("tabType", value);
            },
            block: true,
          }}
          initialValue={component?.extendAttributes?.tabType || "line"}
          name="tabType"
          label="Tab 类型"
        />

        <Divider>操作按钮</Divider>

        {/* 显示新增按钮 */}
        <ProFormSwitch
          name="showAddButton"
          label="显示新增按钮"
          initialValue={component?.extendAttributes?.showAddButton ?? true}
          fieldProps={{
            onChange: (checked: boolean) => {
              updateExtendAttributes("showAddButton", checked);
            },
          }}
        />

        {/* 显示编辑按钮 */}
        <ProFormSwitch
          name="showEditButton"
          label="显示编辑按钮"
          initialValue={component?.extendAttributes?.showEditButton ?? true}
          fieldProps={{
            onChange: (checked: boolean) => {
              updateExtendAttributes("showEditButton", checked);
            },
          }}
        />

        {/* 显示删除按钮 */}
        <ProFormSwitch
          name="showDeleteButton"
          label="显示删除按钮"
          initialValue={component?.extendAttributes?.showDeleteButton ?? true}
          fieldProps={{
            onChange: (checked: boolean) => {
              updateExtendAttributes("showDeleteButton", checked);
            },
          }}
        />

        <Divider>分页配置</Divider>

        {/* 每页条数 */}
        <ProFormDigit
          name="pageSize"
          label="每页条数"
          initialValue={component?.extendAttributes?.pagination?.pageSize || 10}
          min={5}
          max={100}
          fieldProps={{
            onChange: (value: any) => {
              updateExtendAttributes("pagination", {
                ...component?.extendAttributes?.pagination,
                pageSize: value,
              });
            },
          }}
        />

        <Divider>关联对象配置</Divider>

        {/* 关联对象列表 */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">已配置的关联对象</span>
            <Button
              type="primary"
              size="small"
              icon={<PlusOutlined />}
              onClick={() => openModal()}
            >
              添加
            </Button>
          </div>

          {associatedObjects.length > 0 ? (
            <Table
              dataSource={associatedObjects}
              columns={columns}
              rowKey="id"
              size="small"
              pagination={false}
            />
          ) : (
            <Empty
              description="暂无关联对象配置"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          )}
        </div>
      </ProForm>

      {/* 新增/编辑关联对象弹窗 */}
      <Modal
        title={editingConfig ? "编辑关联对象" : "新增关联对象"}
        open={modalVisible}
        onOk={handleSave}
        onCancel={closeModal}
        confirmLoading={loading}
        width={600}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          {/* 选择关联对象 */}
          <Form.Item
            name="associatedCoId"
            label="选择关联对象"
            rules={[{ required: true, message: "请选择关联对象" }]}
          >
            <Select
              placeholder="请选择关联对象"
              showSearch
              optionFilterProp="label"
              onChange={handleObjectChange}
              options={objectList.map((obj) => ({
                label: obj.objectName,
                value: obj.id,
              }))}
            />
          </Form.Item>

          {/* 隐藏字段 */}
          <Form.Item name="associatedObjectTable" hidden>
            <Input />
          </Form.Item>
          <Form.Item name="associatedObjectName" hidden>
            <Input />
          </Form.Item>

          {/* 选择表单视图 */}
          <Form.Item
            name="associatedCoFormViewId"
            label="选择表单视图"
            rules={[{ required: true, message: "请选择表单视图" }]}
          >
            <Select
              placeholder="请选择表单视图"
              showSearch
              optionFilterProp="label"
              options={[]} // TODO: 从接口获取表单视图列表
            />
          </Form.Item>

          {/* Tab 标签 */}
          <Form.Item
            name="tabLabel"
            label="Tab 标签名称"
            rules={[{ required: true, message: "请输入 Tab 标签名称" }]}
          >
            <Input placeholder="请输入 Tab 标签名称" />
          </Form.Item>

          <Divider>锚定字段配置</Divider>

          {/* 第一处锚定字段 */}
          <Card
            size="small"
            title="第一处锚定字段"
            className="mb-4"
            extra={
              <Tag color="blue">
                写入主对象相关ID信息
              </Tag>
            }
          >
            <Form.Item
              name="primaryAnchorFieldId"
              label="选择字段"
              rules={[{ required: true, message: "请选择第一处锚定字段" }]}
              extra="用于新增/编辑时写入：主对象ID_主对象表单视图ID_关联对象组件ID"
            >
              <Select
                placeholder="请选择锚定字段"
                showSearch
                optionFilterProp="label"
                onChange={(value, option: any) => {
                  form.setFieldsValue({
                    primaryAnchorFieldName: option?.fieldName,
                  });
                }}
                options={
                  fieldList[form.getFieldValue("associatedCoId")]?.map((field) => ({
                    label: field.fieldLabel,
                    value: field.id,
                    fieldName: field.fieldName,
                  })) || []
                }
              />
            </Form.Item>
            <Form.Item name="primaryAnchorFieldName" hidden>
              <Input />
            </Form.Item>
          </Card>

          {/* 第二处锚定字段 */}
          <Card
            size="small"
            title="第二处锚定字段"
            className="mb-4"
            extra={
              <Tag color="green">
                写入关联对象识别信息
              </Tag>
            }
          >
            <Form.Item
              name="secondaryAnchorFieldId"
              label="选择字段"
              rules={[{ required: true, message: "请选择第二处锚定字段" }]}
              extra="用于主表写入：主表实例ID_明细行号"
            >
              <Select
                placeholder="请选择锚定字段"
                showSearch
                optionFilterProp="label"
                onChange={(value, option: any) => {
                  form.setFieldsValue({
                    secondaryAnchorFieldName: option?.fieldName,
                  });
                }}
                options={
                  fieldList[form.getFieldValue("associatedCoId")]?.map((field) => ({
                    label: field.fieldLabel,
                    value: field.id,
                    fieldName: field.fieldName,
                  })) || []
                }
              />
            </Form.Item>
            <Form.Item name="secondaryAnchorFieldName" hidden>
              <Input />
            </Form.Item>
          </Card>

          {/* 显示列配置 */}
          <Form.Item
            name="displayColumns"
            label="显示列配置"
            extra="选择要在表格中显示的字段"
          >
            <Select
              mode="multiple"
              placeholder="请选择要显示的列"
              showSearch
              optionFilterProp="label"
              options={
                fieldList[form.getFieldValue("associatedCoId")]?.map((field) => ({
                  label: field.fieldLabel,
                  value: field.fieldName,
                })) || []
              }
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AssociatedObjectConfig;
