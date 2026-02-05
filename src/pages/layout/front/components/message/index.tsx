import MyIcon from "@/components/MyIcon";
import MessageApi from "@/api/methods/message";
import { Badge, Dropdown, Empty, List, Spin, Tabs, Tag, Tooltip, message } from "antd";
import { useCallback, useEffect, useState } from "react";
import { history } from "@umijs/max";

/**
 * 消息状态映射
 */
const statusMap: Record<string, { text: string; color: string; bgColor: string }> = {
  "00": { text: "待办", color: "#fa8c16", bgColor: "#fff7e6" },
  "01": { text: "已办", color: "#52c41a", bgColor: "#f6ffed" },
  "02": { text: "待阅", color: "#1890ff", bgColor: "#e6f7ff" },
  "03": { text: "已阅", color: "#8c8c8c", bgColor: "#fafafa" },
  "04": { text: "留痕", color: "#722ed1", bgColor: "#f9f0ff" },
};

/**
 * 消息通知组件
 * @description 在 Header 中显示铃铛图标，点击展示消息列表
 */
const MessageNotification: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<MessageModule.MessageItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [activeTab, setActiveTab] = useState<string>("all");

  /**
   * 获取消息列表
   */
  const fetchMessages = useCallback(async () => {
    setLoading(true);
    try {
      const res: any = await MessageApi.getMessageList({
        current: 1,
        pageSize: 50,
        // 只获取待办和待阅的消息
        statusList: ["00", "02"],
      });
      if (res.code === "200" || res.code === 200) {
        const list = res.data?.list || [];
        setMessages(list);
        // 计算未读数量（待办 + 待阅）
        const unread = list.filter(
          (item: MessageModule.MessageItem) => item.status === "00" || item.status === "02"
        ).length;
        setUnreadCount(unread);
      }
    } catch (error) {
      console.error("获取消息列表失败:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * 标记消息为已读/已办
   */
  const handleMarkAsRead = async (item: MessageModule.MessageItem) => {
    try {
      const newStatus = item.status === "00" ? "01" : "03"; // 待办->已办, 待阅->已阅
      const res: any = await MessageApi.updateMessageStatus({
        id: item.id,
        status: newStatus,
      });
      if (res.code === "200" || res.code === 200) {
        message.success("操作成功");
        fetchMessages();
      }
    } catch (error) {
      message.error("操作失败");
    }
  };

  /**
   * 处理消息点击
   */
  const handleMessageClick = (item: MessageModule.MessageItem) => {
    // 如果消息有链接，跳转到对应页面
    if (item.messageContent?.linkUrl) {
      history.push(item.messageContent.linkUrl);
    }
    // 标记为已读
    if (item.status === "00" || item.status === "02") {
      handleMarkAsRead(item);
    }
    setOpen(false);
  };

  /**
   * 查看全部消息
   */
  const handleViewAll = () => {
    history.push("/sys/message/data");
    setOpen(false);
  };

  /**
   * 全部标记为已读
   */
  const handleMarkAllAsRead = async () => {
    try {
      const res: any = await MessageApi.markAllAsRead();
      if (res.code === "200" || res.code === 200) {
        message.success("已全部标记为已读");
        fetchMessages();
      }
    } catch (error) {
      message.error("操作失败");
    }
  };

  /**
   * 根据 Tab 过滤消息
   */
  const getFilteredMessages = () => {
    if (activeTab === "all") return messages;
    if (activeTab === "todo") return messages.filter((m) => m.status === "00");
    if (activeTab === "toread") return messages.filter((m) => m.status === "02");
    return messages;
  };

  /**
   * 格式化时间
   */
  const formatTime = (time?: string) => {
    if (!time) return "";
    const date = new Date(time);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "刚刚";
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return time.slice(0, 10);
  };

  useEffect(() => {
    if (open) {
      fetchMessages();
    }
  }, [open, fetchMessages]);

  // 定时刷新未读数量
  useEffect(() => {
    fetchMessages();
    const timer = setInterval(fetchMessages, 60000); // 每分钟刷新一次
    return () => clearInterval(timer);
  }, [fetchMessages]);

  /**
   * 消息列表内容
   */
  const messageContent = (
    <div
      className="bg-white rounded-lg shadow-lg"
      style={{ width: 380, maxHeight: 480 }}
    >
      {/* 头部 */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
        <span className="text-base font-medium text-gray-800">消息通知</span>
        <div className="flex gap-3">
          <span
            className="text-xs text-blue-500 cursor-pointer hover:text-blue-600"
            onClick={handleMarkAllAsRead}
          >
            全部已读
          </span>
          <span
            className="text-xs text-blue-500 cursor-pointer hover:text-blue-600"
            onClick={handleViewAll}
          >
            查看全部
          </span>
        </div>
      </div>

      {/* Tab 切换 */}
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        centered
        size="small"
        className="px-2"
        items={[
          {
            key: "all",
            label: (
              <span>
                全部
                {messages.length > 0 && (
                  <Badge
                    count={messages.length}
                    size="small"
                    className="ml-1"
                    style={{ backgroundColor: "#8c8c8c" }}
                  />
                )}
              </span>
            ),
          },
          {
            key: "todo",
            label: (
              <span>
                待办
                {messages.filter((m) => m.status === "00").length > 0 && (
                  <Badge
                    count={messages.filter((m) => m.status === "00").length}
                    size="small"
                    className="ml-1"
                    style={{ backgroundColor: "#fa8c16" }}
                  />
                )}
              </span>
            ),
          },
          {
            key: "toread",
            label: (
              <span>
                待阅
                {messages.filter((m) => m.status === "02").length > 0 && (
                  <Badge
                    count={messages.filter((m) => m.status === "02").length}
                    size="small"
                    className="ml-1"
                    style={{ backgroundColor: "#1890ff" }}
                  />
                )}
              </span>
            ),
          },
        ]}
      />

      {/* 消息列表 */}
      <div style={{ maxHeight: 340, overflowY: "auto" }}>
        <Spin spinning={loading}>
          {getFilteredMessages().length > 0 ? (
            <List
              dataSource={getFilteredMessages()}
              renderItem={(item) => {
                const statusInfo = statusMap[item.status] || statusMap["03"];
                return (
                  <List.Item
                    className="px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => handleMessageClick(item)}
                    style={{
                      borderLeft: `3px solid ${statusInfo.color}`,
                      backgroundColor:
                        item.status === "00" || item.status === "02"
                          ? statusInfo.bgColor
                          : "transparent",
                    }}
                  >
                    <div className="w-full">
                      <div className="flex justify-between items-start mb-1">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <Tag
                            color={statusInfo.color}
                            style={{ margin: 0, fontSize: 10, padding: "0 4px" }}
                          >
                            {statusInfo.text}
                          </Tag>
                          <Tooltip title={item.messageSubject}>
                            <span className="text-sm font-medium text-gray-800 truncate flex-1">
                              {item.messageSubject}
                            </span>
                          </Tooltip>
                        </div>
                        <span className="text-xs text-gray-400 ml-2 whitespace-nowrap">
                          {formatTime(item.createTime)}
                        </span>
                      </div>
                      <Tooltip title={item.messageContent?.text}>
                        <p className="text-xs text-gray-500 mb-1 line-clamp-2">
                          {item.messageContent?.text || "暂无内容"}
                        </p>
                      </Tooltip>
                      <div className="flex items-center gap-2">
                        {item.messageTags?.slice(0, 2).map((tag, index) => (
                          <Tag
                            key={index}
                            style={{
                              margin: 0,
                              fontSize: 10,
                              padding: "0 4px",
                              backgroundColor: "#f0f0f0",
                              border: "none",
                            }}
                          >
                            {tag}
                          </Tag>
                        ))}
                        {item.messageSources?.[0]?.sourceName && (
                          <span className="text-xs text-gray-400">
                            来自: {item.messageSources[0].sourceName}
                          </span>
                        )}
                      </div>
                    </div>
                  </List.Item>
                );
              }}
            />
          ) : (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="暂无消息"
              className="py-8"
            />
          )}
        </Spin>
      </div>

      {/* 底部 */}
      <div
        className="px-4 py-2 border-t border-gray-100 text-center cursor-pointer hover:bg-gray-50"
        onClick={handleViewAll}
      >
        <span className="text-sm text-blue-500">进入消息中心</span>
      </div>
    </div>
  );

  return (
    <Dropdown
      dropdownRender={() => messageContent}
      trigger={["click"]}
      open={open}
      onOpenChange={setOpen}
      placement="bottomRight"
    >
      <div className="w-6 h-6 flex items-center justify-center cursor-pointer relative">
        <Badge count={unreadCount} size="small" offset={[2, -2]}>
          <MyIcon iconName="nova-xiaoxi" size={16} color="#fff" />
        </Badge>
      </div>
    </Dropdown>
  );
};

export default MessageNotification;
