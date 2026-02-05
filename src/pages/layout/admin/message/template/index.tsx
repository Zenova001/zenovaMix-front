import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import MyIcon from "@/components/MyIcon";
import {
  ActionType,
  DrawerForm,
  PageContainer,
  ProForm,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from "@ant-design/pro-components";
import type { ProColumns } from "@ant-design/pro-components";
import { Button, message, Modal, Space, Tag, Tooltip } from "antd";
import { useRef, useState } from "react";
import MessageApi from "@/api/methods/message";

/**
 * 消息状态映射
 */
const statusMap: Record<string, { text: string; color: string }> = {
  "00": { text: "待办", color: "orange" },
  "01": { text: "已办", color: "green" },
  "02": { text: "待阅", color: "blue" },
  "03": { text: "已阅", color: "default" },
  "04": { text: "记录留痕", color: "purple" },
};

/**
 * 消息模式映射
 */
const messageModeOptions = [
  { label: "默认", value: "default" },
  { label: "纯文本邮件", value: "utext-email" },
  { label: "HTML邮件", value: "html-email" },
];

/**
 * 消息模板管理页面
 * @description 实现消息模板的增删改查功能
 */
const MessageTemplate: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<MessageModule.MessageTemplate | null>(null);
  const [loading, setLoading] = useState(false);

  /**
   * 获取消息模板列表
   */
  const fetchTemplateList = async (params: any) => {
    try {
      const res: any = await MessageApi.getTemplatePageList({
        current: params.current,
        pageSize: params.pageSize,
        messageTemplateName: params.messageTemplateName,
        status: params.status,
        messageTags: params.messageTags,
      });
      if (res.code === "200" || res.code === 200) {
        return {
          data: res.data?.list || [],
          success: true,
          total: res.data?.total || 0,
        };
      }
      return { data: [], success: false, total: 0 };
    } catch (error) {
      console.error("获取消息模板列表失败:", error);
      return { data: [], success: false, total: 0 };
    }
  };

  /**
   * 新增消息模板
   */
  const handleAdd = async (values: MessageModule.MessageTemplate) => {
    setLoading(true);
    try {
      const res: any = await MessageApi.addTemplate(values);
      if (res.code === "200" || res.code === 200) {
        message.success("新增成功");
        setDrawerVisible(false);
        actionRef.current?.reload();
        return true;
      } else {
        message.error(res.message || "新增失败");
        return false;
      }
    } catch (error) {
      message.error("新增失败，请稍后重试");
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * 更新消息模板
   */
  const handleUpdate = async (values: MessageModule.MessageTemplate) => {
    setLoading(true);
    try {
      const res: any = await MessageApi.updateTemplate({
        ...values,
        id: editingRecord?.id,
      });
      if (res.code === "200" || res.code === 200) {
        message.success("更新成功");
        setDrawerVisible(false);
        setEditingRecord(null);
        actionRef.current?.reload();
        return true;
      } else {
        message.error(res.message || "更新失败");
        return false;
      }
    } catch (error) {
      message.error("更新失败，请稍后重试");
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * 删除消息模板
   */
  const handleDelete = async (record: MessageModule.MessageTemplate) => {
    Modal.confirm({
      title: "确认删除",
      content: `确定要删除消息模板「${record.messageTemplateName}」吗？`,
      okText: "确认",
      cancelText: "取消",
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          const res: any = await MessageApi.deleteTemplate({ id: record.id });
          if (res.code === "200" || res.code === 200) {
            message.success("删除成功");
            actionRef.current?.reload();
          } else {
            message.error(res.message || "删除失败");
          }
        } catch (error) {
          message.error("删除失败，请稍后重试");
        }
      },
    });
  };

  /**
   * 打开编辑抽屉
   */
  const handleEdit = (record: MessageModule.MessageTemplate) => {
    setEditingRecord(record);
    setDrawerVisible(true);
  };

  /**
   * 打开新增抽屉
   */
  const handleOpenAdd = () => {
    setEditingRecord(null);
    setDrawerVisible(true);
  };

  /**
   * 表格列定义
   */
  const columns: ProColumns<MessageModule.MessageTemplate>[] = [
    {
      title: "消息模板名称",
      dataIndex: "messageTemplateName",
      key: "messageTemplateName",
      width: 180,
      ellipsis: true,
      formItemProps: {
        labelCol: { span: 8 },
      },
    },
    {
      title: "消息标签",
      dataIndex: "messageTags",
      key: "messageTags",
      width: 200,
      search: false,
      render: (_, record) => (
        <Space wrap>
          {record.messageTags?.map((tag, index) => (
            <Tag key={index} color="blue">
              {tag}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: "接收人",
      dataIndex: "receiverList",
      key: "receiverList",
      width: 200,
      search: false,
      render: (_, record) => (
        <Space wrap>
          {record.receiverList?.slice(0, 3).map((receiver, index) => (
            <Tag key={index}>{receiver.receiverName || receiver.receiverId}</Tag>
          ))}
          {record.receiverList?.length > 3 && (
            <Tooltip
              title={record.receiverList
                .slice(3)
                .map((r) => r.receiverName || r.receiverId)
                .join(", ")}
            >
              <Tag>+{record.receiverList.length - 3}</Tag>
            </Tooltip>
          )}
        </Space>
      ),
    },
    {
      title: "消息模式",
      dataIndex: "messageMode",
      key: "messageMode",
      width: 180,
      search: false,
      render: (_, record) => (
        <Space wrap>
          {record.messageMode?.map((mode, index) => {
            const option = messageModeOptions.find((opt) => opt.value === mode);
            return (
              <Tag key={index} color="cyan">
                {option?.label || mode}
              </Tag>
            );
          })}
        </Space>
      ),
    },
    {
      title: "消息主题模板",
      dataIndex: "messageSubjectTemplate",
      key: "messageSubjectTemplate",
      width: 200,
      ellipsis: true,
      search: false,
      formItemProps: {
        labelCol: { span: 8 },
      },
    },
    {
      title: "消息内容模板",
      dataIndex: "messageContentTemplate",
      key: "messageContentTemplate",
      width: 200,
      ellipsis: true,
      search: false,
      render: (_, record) => (
        <Tooltip title={record.messageContentTemplate?.textTemplate}>
          <span>{record.messageContentTemplate?.textTemplate || "-"}</span>
        </Tooltip>
      ),
    },
    {
      title: "消息状态",
      dataIndex: "status",
      key: "status",
      width: 100,
      valueType: "select",
      valueEnum: {
        "00": { text: "待办", status: "Warning" },
        "01": { text: "已办", status: "Success" },
        "02": { text: "待阅", status: "Processing" },
        "03": { text: "已阅", status: "Default" },
        "04": { text: "记录留痕", status: "Default" },
      },
      render: (_, record) => {
        const statusInfo = statusMap[record.status] || { text: "未知", color: "default" };
        return <Tag color={statusInfo.color}>{statusInfo.text}</Tag>;
      },
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      width: 180,
      search: false,
      valueType: "dateTime",
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      width: 180,
      fixed: "right",
      search: false,
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<MyIcon iconName="nova-edit" />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="primary"
            danger
            size="small"
            icon={<MyIcon iconName="nova-delete" />}
            onClick={() => handleDelete(record)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer>
      <ProTable<MessageModule.MessageTemplate>
        actionRef={actionRef}
        columns={columns}
        rowKey="id"
        scroll={{ x: 1500 }}
        request={fetchTemplateList}
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
        }}
        toolbar={{
          title: "消息模板管理",
          actions: [
            <Button
              type="primary"
              key="add"
              icon={<MyIcon iconName="nova-plus" />}
              onClick={handleOpenAdd}
            >
              新增
            </Button>,
          ],
        }}
        search={{
          labelWidth: "auto",
          defaultCollapsed: false,
        }}
        dateFormatter="string"
      />

      {/* 新增/编辑抽屉 */}
      <DrawerForm<MessageModule.MessageTemplate>
        title={editingRecord ? "编辑消息模板" : "新增消息模板"}
        width={600}
        open={drawerVisible}
        drawerProps={{
          destroyOnClose: true,
          onClose: () => {
            setDrawerVisible(false);
            setEditingRecord(null);
          },
        }}
        initialValues={editingRecord || {}}
        onFinish={async (values) => {
          if (editingRecord) {
            return await handleUpdate(values);
          }
          return await handleAdd(values);
        }}
        loading={loading}
      >
        <ProForm.Group>
          <ProFormText
            width="md"
            name="messageTemplateName"
            label="消息模板名称"
            placeholder="请输入消息模板名称"
            rules={[{ required: true, message: "请输入消息模板名称" }]}
          />
          <ProFormSelect
            width="md"
            name="status"
            label="消息状态"
            placeholder="请选择消息状态"
            options={[
              { label: "待办", value: "00" },
              { label: "已办", value: "01" },
              { label: "待阅", value: "02" },
              { label: "已阅", value: "03" },
              { label: "记录留痕", value: "04" },
            ]}
            rules={[{ required: true, message: "请选择消息状态" }]}
          />
        </ProForm.Group>

        <ProForm.Group>
          <ProFormSelect
            width="md"
            name="messageTags"
            label="消息标签"
            placeholder="请选择或输入消息标签"
            mode="tags"
            fieldProps={{
              tokenSeparators: [",", "，"],
            }}
          />
          <ProFormSelect
            width="md"
            name="messageMode"
            label="消息模式"
            placeholder="请选择消息模式"
            mode="multiple"
            options={messageModeOptions}
            rules={[{ required: true, message: "请选择消息模式" }]}
          />
        </ProForm.Group>

        <ProForm.Group>
          <AddressBook width="md" name="receiverList" label="接收人" />
        </ProForm.Group>

        <ProFormText
          name="messageSubjectTemplate"
          label="消息主题生成规则"
          placeholder="请输入消息主题模板，支持变量如 ${userName}"
          rules={[{ required: true, message: "请输入消息主题生成规则" }]}
        />

        <ProFormTextArea
          name={["messageContentTemplate", "textTemplate"]}
          label="消息内容模板(文本)"
          placeholder="请输入消息内容模板，支持变量如 ${content}"
          fieldProps={{
            rows: 4,
          }}
        />

        <ProFormTextArea
          name={["messageContentTemplate", "htmlTemplate"]}
          label="消息内容模板(HTML)"
          placeholder="请输入HTML格式的消息内容模板"
          fieldProps={{
            rows: 4,
          }}
        />

        <ProFormTextArea
          name="description"
          label="模板描述"
          placeholder="请输入模板描述信息"
          fieldProps={{
            rows: 2,
          }}
        />
      </DrawerForm>
    </PageContainer>
  );
};

export default MessageTemplate;
