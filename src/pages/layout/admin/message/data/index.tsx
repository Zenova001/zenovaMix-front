import SourceContext from "@/components/Context";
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
 * 消息数据管理页面
 * @description 实现消息数据的增删改查功能
 */
const MessageData: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<MessageModule.MessageItem | null>(null);
  const [loading, setLoading] = useState(false);

  /**
   * 获取消息数据列表
   */
  const fetchMessageList = async (params: any) => {
    try {
      const res: any = await MessageApi.getMessagePageList({
        current: params.current,
        pageSize: params.pageSize,
        messageSubject: params.messageSubject,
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
      console.error("获取消息数据列表失败:", error);
      return { data: [], success: false, total: 0 };
    }
  };

  /**
   * 新增消息数据
   */
  const handleAdd = async (values: MessageModule.MessageItem) => {
    setLoading(true);
    try {
      const res: any = await MessageApi.addMessage(values);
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
   * 更新消息数据
   */
  const handleUpdate = async (values: MessageModule.MessageItem) => {
    setLoading(true);
    try {
      const res: any = await MessageApi.updateMessage({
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
   * 删除消息数据
   */
  const handleDelete = async (record: MessageModule.MessageItem) => {
    Modal.confirm({
      title: "确认删除",
      content: `确定要删除消息「${record.messageSubject}」吗？`,
      okText: "确认",
      cancelText: "取消",
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          const res: any = await MessageApi.deleteMessage({ id: record.id });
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
  const handleEdit = (record: MessageModule.MessageItem) => {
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
  const columns: ProColumns<MessageModule.MessageItem>[] = [
    {
      title: "消息主题",
      dataIndex: "messageSubject",
      key: "messageSubject",
      width: 200,
      ellipsis: true,
    },
    {
      title: "消息标签",
      dataIndex: "messageTags",
      key: "messageTags",
      width: 180,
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
      title: "消息来源",
      dataIndex: "messageSources",
      key: "messageSources",
      width: 180,
      search: false,
      render: (_, record) => (
        <Space wrap>
          {record.messageSources?.slice(0, 2).map((source, index) => (
            <Tag key={index} color="geekblue">
              {source.sourceName || source.sourceType || "-"}
            </Tag>
          ))}
          {record.messageSources?.length > 2 && (
            <Tooltip
              title={record.messageSources
                .slice(2)
                .map((s) => s.sourceName || s.sourceType)
                .join(", ")}
            >
              <Tag>+{record.messageSources.length - 2}</Tag>
            </Tooltip>
          )}
        </Space>
      ),
    },
    {
      title: "消息模式",
      dataIndex: "messageMode",
      key: "messageMode",
      width: 150,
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
      title: "消息内容",
      dataIndex: "messageContent",
      key: "messageContent",
      width: 200,
      ellipsis: true,
      search: false,
      render: (_, record) => (
        <Tooltip title={record.messageContent?.text}>
          <span>{record.messageContent?.text || "-"}</span>
        </Tooltip>
      ),
    },
    {
      title: "接收人",
      dataIndex: "receiver",
      key: "receiver",
      width: 120,
      search: false,
      render: (_, record) => (
        <Tag>{record.receiver?.receiverName || record.receiver?.receiverId || "-"}</Tag>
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
      <ProTable<MessageModule.MessageItem>
        actionRef={actionRef}
        columns={columns}
        rowKey="id"
        scroll={{ x: 1400 }}
        request={fetchMessageList}
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
        }}
        toolbar={{
          title: "消息数据管理",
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
      <DrawerForm<MessageModule.MessageItem>
        title={editingRecord ? "编辑消息数据" : "新增消息数据"}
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
            name="messageSubject"
            label="消息主题"
            placeholder="请输入消息主题"
            rules={[{ required: true, message: "请输入消息主题" }]}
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

        <ProForm.Item name="messageSources" label="消息来源">
          <SourceContext />
        </ProForm.Item>

        <ProFormText
          name={["receiver", "receiverName"]}
          label="接收人名称"
          placeholder="请输入接收人名称"
        />

        <ProFormText
          name={["receiver", "receiverId"]}
          label="接收人ID"
          placeholder="请输入接收人ID"
        />

        <ProFormTextArea
          name={["messageContent", "text"]}
          label="消息内容(文本)"
          placeholder="请输入消息内容"
          fieldProps={{
            rows: 4,
          }}
          rules={[{ required: true, message: "请输入消息内容" }]}
        />

        <ProFormText
          name={["messageContent", "linkUrl"]}
          label="链接地址"
          placeholder="请输入相关链接地址"
        />
      </DrawerForm>
    </PageContainer>
  );
};

export default MessageData;
