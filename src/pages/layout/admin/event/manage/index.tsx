import EventApi from "@/api/methods/event";
import EventDesign from "@/components/EventDesign";
import MyIcon from "@/components/MyIcon";
import {
  PageContainer,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProTable,
  StepsForm,
} from "@ant-design/pro-components";
import { Button, Drawer, message, Modal, Space } from "antd";
import { useRef, useState } from "react";
import "./index.less";
const EventManage = () => {
  const eventDesignRef = useRef<any>(null);
  const [language, setLanguage] = useState<any>("java");
  const [type, setType] = useState<any>("add");
  const [record, setRecord] = useState<any>(null);
  const columns = [
    {
      title: "事件名称",
      dataIndex: "mixScriptChainName",
      key: "mixScriptChainName",
    },
    {
      title: "事件描述",
      dataIndex: "mixScriptChainDesc",
      key: "mixScriptChainDesc",
    },
    {
      title: "事件语言",
      dataIndex: "language",
      key: "language",
    },
    {
      title: "事件结果类型",
      dataIndex: "resultType",
      key: "resultType",
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      search: false,
      render: (text: any, record: any) => (
        <Space>
          <Button
            type="link"
            onClick={() => {
              setRecord(record);
              setType("edit");
              setOpen(true);
            }}
          >
            编辑
          </Button>
          <Button type="link" danger onClick={() => deleteEvent(record)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];
  // 删除事件
  const deleteEvent = async (record: any) => {
    Modal.confirm({
      title: "确认删除事件吗？",
      okText: "确认",
      okType: "danger",
      onOk: async () => {
        const res: any = await EventApi.deleteEvent({
          id: record.id,
        });
        if (res.code === "200") {
          message.success("删除成功");
          eventDesignRef.current?.reload();
        } else {
          message.error(res.msg || "删除失败");
        }
      },
    });
  };
  const [open, setOpen] = useState(false);
  return (
    <>
      <PageContainer>
        <ProTable
          actionRef={eventDesignRef}
          columns={columns}
          toolbar={{
            title: "事件管理",
            actions: [
              <Button type="primary" onClick={() => setOpen(true)} key="add">
                <MyIcon iconName="nova-plus" /> 新增
              </Button>,
            ],
          }}
          request={async (params) => {
            const res: any = await EventApi.getEventList({
              pageNum: params.current,
              pageSize: params.pageSize,
              filterConditionList: [],
            });
            return {
              success: res.code == "200",
              data: res.data.list,
              total: res.data.total,
            };
          }}
        />
        {/* 新增编辑弹窗 */}
        <Drawer
          title={type === "add" ? "新增事件" : "编辑事件"}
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
            mixScriptChainName: string;
            mixScriptChainDesc: string;
            language: string;
            resultType: string;
            mixScriptNodeList: any[];
          }>
            formProps={{
              validateMessages: {
                required: "此项为必填项",
              },
            }}
            onFinish={async (values) => {
              const nodes = eventDesignRef.current
                ?.getNodes()
                ?.filter(
                  (item: any) =>
                    item.type !== "StartNode" && item.type !== "EndNode"
                );
              const edges = eventDesignRef.current?.getEdges();
              console.log(edges);

              if (eventDesignRef.current?.getNodes().length === 0) {
                message.error("请先添加节点！");
                return Promise.resolve(false);
              }
              if (eventDesignRef.current?.getEdges().length === 0) {
                message.error("请先添加连接！");
                return Promise.resolve(false);
              }
              if (
                eventDesignRef.current?.getNodeLength() - 1 !==
                eventDesignRef.current?.getEdges().length
              ) {
                message.error("请将所有的节点链接起来！");
                return Promise.resolve(false);
              }
              const payload = {
                ...values,
                mixScriptNodeList: nodes.map((item: any) => item.data),
              };
              const res: any = await EventApi.addEvent(payload);
              if (res.code == "200") {
                message.success("新增成功！");
                setOpen(false);
                return Promise.resolve(true);
              }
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
              initialValues={record}
            >
              <ProFormText
                name="mixScriptChainName"
                label="脚本链名称"
                width="md"
                placeholder="请输入脚本链名称"
                rules={[{ required: true }]}
              />

              <ProFormSelect
                name="resultType"
                label="返回类型"
                width="md"
                rules={[{ required: true }]}
                options={[
                  {
                    label: "布尔值",
                    value: "boolean",
                  },
                  {
                    label: "数组",
                    value: "list",
                  },
                  {
                    label: "集合",
                    value: "map",
                  },
                ]}
              />
              <ProFormTextArea
                name="mixScriptChainDesc"
                label="脚本链描述"
                width="md"
              />
              <ProFormRadio.Group
                name="language"
                label="运行方式"
                initialValue={language}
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
                  onChange: (e) => setLanguage(e.target.value),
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
              initialValues={record}
            >
              <div className="w-[80vw] h-[68vh] border mb-2 border-gray-300 flex">
                <EventDesign
                  ref={eventDesignRef}
                  mode={language}
                  initialValues={record}
                />
              </div>
            </StepsForm.StepForm>
          </StepsForm>
        </Drawer>
      </PageContainer>
    </>
  );
};
export default EventManage;
