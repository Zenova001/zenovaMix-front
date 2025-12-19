import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import MyIcon from "@/components/MyIcon";
import {
  DrawerForm,
  PageContainer,
  ProForm,
  ProFormSelect,
  ProFormText,
  ProTable,
} from "@ant-design/pro-components";
import { Button } from "antd";

const MessageTemplate = () => {
  const columns: any = [
    {
      title: "消息模板名称",
      dataIndex: "messageTemplateName",
      key: "messageTemplateName",
      formItemProps: {
        labelCol: { span: 8 },
      },
    },
    {
      title: "消息标签",
      dataIndex: "messageTags",
      key: "messageTags",
    },
    {
      title: "接收人",
      dataIndex: "receiverList",
      key: "receiverList",
    },
    {
      title: "消息模式",
      dataIndex: "messageMode",
      key: "messageMode",
    },
    {
      title: "消息主题模板",
      dataIndex: "messageSubjectTemplate",
      key: "messageSubjectTemplate",
      formItemProps: {
        labelCol: { span: 8 },
      },
    },
    {
      title: "消息内容模板",
      dataIndex: "messageContentTemplate",
      key: "messageContentTemplate",
      formItemProps: {
        labelCol: { span: 8 },
      },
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
          title: "消息模板管理",
          actions: [
            <DrawerForm
              title="新增消息模板"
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
                  name="messageTemplateName"
                  label="消息模板名称"
                />
                <ProFormText width="md" name="messageTags" label="消息标签" />
              </ProForm.Group>

              <ProForm.Group>
                <AddressBook width="md" name="receiverList" label="接收人" />
                <ProFormSelect
                  width="md"
                  name="messageMode"
                  label="消息模式"
                  options={[
                    { label: "默认", value: "default" },
                    { label: "纯文本邮件", value: "utext-email" },
                    { label: "HTML邮件", value: "html-email" },
                  ]}
                />
              </ProForm.Group>
              <ProFormText name="messageContentTemplate" label="消息内容模板" />
              <ProFormText
                name="messageSubjectTemplate"
                label="消息主题生成规则"
              />
            </DrawerForm>,
          ],
        }}
      />
    </PageContainer>
  );
};
export default MessageTemplate;
