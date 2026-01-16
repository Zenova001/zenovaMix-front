import EventDesign from "@/components/EventDesign";
import MyIcon from "@/components/MyIcon";
import {
  PageContainer,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProTable,
  StepsForm,
} from "@ant-design/pro-components";
import { Button, Drawer, Space } from "antd";
import { useRef, useState } from "react";
import "./index.less";
const EventManage = () => {
  const eventDesignRef = useRef<any>(null);
  const [mode, setMode] = useState<any>("java");
  const columns = [
    {
      title: "事件名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "事件类型",
      dataIndex: "type",
      key: "type",
    },
    {
      title: "应用场景",
      dataIndex: "scene",
      key: "scene",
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
  const [open, setOpen] = useState(false);
  return (
    <>
      <PageContainer>
        <ProTable
          columns={columns}
          toolbar={{
            title: "事件管理",
            actions: [
              <Button type="primary" onClick={() => setOpen(true)} key="add">
                <MyIcon iconName="nova-plus" /> 新增
              </Button>,
            ],
          }}
        />
        {/* 新增编辑弹窗 */}
        <Drawer
          title="新增事件"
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
            onFinish={(values) => {
              console.log(eventDesignRef.current?.getNodes());
              return Promise.resolve(true);
            }}
          >
            <StepsForm.StepForm<{
              name: string;
            }>
              name="base"
              title="创建事件"
              stepProps={{
                description: "填写基本信息",
              }}
            >
              <ProFormText
                name="actionName"
                label="事件名称"
                width="md"
                tooltip="最长为 24 位，用于标定的唯一 id"
                placeholder="请输入名称"
                rules={[{ required: true }]}
              />
              <ProFormSelect
                name="actionType"
                label="事件类型"
                width="md"
                rules={[{ required: true }]}
                options={[
                  {
                    label: "系统事件",
                    value: "system",
                  },
                  {
                    label: "业务事件",
                    value: "business",
                  },
                ]}
              />
              <ProFormSelect
                name="scene"
                label="应用场景"
                width="md"
                rules={[{ required: true }]}
                options={[
                  {
                    label: "表单",
                    value: "form",
                  },
                  {
                    label: "脚本",
                    value: "script",
                  },
                ]}
              />
              <ProFormRadio.Group
                name="mode"
                label="运行方式"
                options={[
                  {
                    label: "仅JAVA",
                    value: "java",
                  },
                  {
                    label: "混合使用",
                    value: "mixed",
                  },
                ]}
                fieldProps={{
                  value: mode,
                  onChange: (e) => setMode(e.target.value),
                }}
              />
            </StepsForm.StepForm>
            <StepsForm.StepForm<{
              checkbox: string;
            }>
              name="event"
              title="配置事件"
              stepProps={{
                description: "这里配置事件",
              }}
              onFinish={async () => {
                return true;
              }}
            >
              <div className="w-[80vw] h-[68vh] border mb-2 border-gray-300 flex">
                <EventDesign ref={eventDesignRef} mode={mode} />
              </div>
            </StepsForm.StepForm>
          </StepsForm>
        </Drawer>
      </PageContainer>
    </>
  );
};
export default EventManage;
