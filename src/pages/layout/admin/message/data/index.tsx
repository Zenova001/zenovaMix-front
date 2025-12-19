import { PageContainer } from "@ant-design/pro-components";

import { ProTable } from "@ant-design/pro-components";

import { DrawerForm } from "@ant-design/pro-components";

import { Button } from "antd";

import MyIcon from "@/components/MyIcon";

import { ProForm } from "@ant-design/pro-components";

import SourceContext from "@/components/Context";
import { ProFormText } from "@ant-design/pro-components";

const MessageData = () => {
  const columns: any = [
    {
      title: "消息主题",
      dataIndex: "messageSubject",
      key: "messageSubject",
    },
    {
      title: "消息标签",
      dataIndex: "messageTags",
      key: "messageTags",
    },
    {
      title: "消息来源",
      dataIndex: "messageSources",
      key: "messageSources",
    },
    {
      title: "消息模式",
      dataIndex: "messageMode",
      key: "messageMode",
    },
    {
      title: "消息内容模板",
      dataIndex: "messageContent",
      key: "messageContent",
    },
    {
      title: "接收人",
      dataIndex: "receiverList",
      key: "receiverList",
    },
    {
      title: "消息状态",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      search: false,
      render: (text: string, record: any) => (
        <div>
          <Button type="primary" key="edit">
            <MyIcon iconName="nova-edit" /> 编辑
          </Button>
          <Button type="primary" danger key="delete">
            <MyIcon iconName="nova-delete" /> 删除
          </Button>
        </div>
      ),
    },
  ];
  return (
    <PageContainer>
      <ProTable
        columns={columns}
        toolbar={{
          title: "消息数据管理",
          actions: [
            <DrawerForm
              title="新增消息数据"
              drawerProps={{ closable: false }}
              trigger={
                <Button type="primary" key="add">
                  <MyIcon iconName="nova-plus" /> 新增
                </Button>
              }
            >
              <ProForm.Group>
                <ProFormText
                  width="md"
                  name="messageDataName"
                  label="消息数据名称"
                />
                <ProFormText width="md" name="messageTags" label="消息标签" />
              </ProForm.Group>
              <ProForm.Item name="messageSources" label="消息来源">
                <SourceContext />
              </ProForm.Item>
            </DrawerForm>,
          ],
        }}
      />
    </PageContainer>
  );
};
export default MessageData;
