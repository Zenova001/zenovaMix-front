import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import MyIcon from "@/components/MyIcon";
import ProcessDesign from "@/components/ProcessDesign";
import {
  PageContainer,
  ProFormSelect,
  ProFormText,
  ProTable,
  StepsForm,
} from "@ant-design/pro-components";
import { Button, Drawer, Form, Space } from "antd";
import { useState } from "react";
import "./index.less";
const ProcessTemplate = () => {
  const [nodeConfig, setNodeConfig] = useState<any>({ nodeUserList: [] });
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<any>(0);
  const columns = [
    {
      title: "模板名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "模板类型",
      dataIndex: "type",
      key: "type",
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      search: false,
      render: (text: any, record: any) => (
        <Space>
          <Button>编辑</Button>
          <Button>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <PageContainer>
        <ProTable
          columns={columns}
          toolbar={{
            title: "流程模板管理",
            actions: [
              <Button type="primary" onClick={() => setOpen(true)} key="add">
                <MyIcon iconName="nova-plus" /> 新增
              </Button>,
            ],
          }}
        />
        {/* 新增编辑弹窗 */}
        <Drawer
          title="新增流程模板"
          width={"100%"}
          destroyOnHidden
          onClose={() => setOpen(false)}
          open={open}
          extra={[
            <div
              onClick={() => setOpen(false)}
              className="cursor-pointer"
              key="cancel"
            >
              <MyIcon iconName="nova-guanbi" />
            </div>,
          ]}
          closable={false}
        >
          <StepsForm<{
            name: string;
          }>
            formProps={{
              validateMessages: {
                required: "此项为必填项",
              },
            }}
            current={current}
            onCurrentChange={setCurrent}
            onFinish={() => {
              console.log(nodeConfig);
              return Promise.resolve(true);
            }}
          >
            <StepsForm.StepForm<{
              name: string;
            }>
              name="base"
              title="创建模板"
              stepProps={{
                description: "填写基本信息",
              }}
            >
              <ProFormText
                name="processTemplateName"
                label="模板名称"
                width="md"
                tooltip="最长为 24 位，用于标定的唯一 id"
                placeholder="请输入名称"
                rules={[{ required: true }]}
              />
              <ProFormSelect
                name="associatedCoInfo"
                label="自定义对象信息"
                width="md"
                tooltip="最长为 24 位，用于标定的唯一 id"
                placeholder="请输入名称"
                options={[
                  { label: "自定义对象1", value: "customObject1" },
                  { label: "自定义对象2", value: "customObject2" },
                ]}
                rules={[{ required: true }]}
              />
              <Form.Item label="发起人身份">
                <AddressBook placeholder="请选择发起人身份" />
              </Form.Item>
            </StepsForm.StepForm>
            <StepsForm.StepForm<{
              checkbox: string;
            }>
              name="event"
              title="配置模板"
              stepProps={{
                description: "这里配置模板",
              }}
            >
              <div className="w-[80vw] h-[68vh]">
                <ProcessDesign
                  nodeConfig={nodeConfig}
                  setNodeConfig={setNodeConfig}
                />
              </div>
            </StepsForm.StepForm>
          </StepsForm>
        </Drawer>
      </PageContainer>
    </>
  );
};
export default ProcessTemplate;
