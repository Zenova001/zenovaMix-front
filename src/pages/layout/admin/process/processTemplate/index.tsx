import MyIcon from "@/components/MyIcon";
import ProcessDesign from "@/components/ProcessDesign";
import {
  PageContainer,
  ProFormText,
  ProTable,
  StepsForm,
} from "@ant-design/pro-components";
import { Button, Drawer, Space } from "antd";
import { useRef, useState } from "react";
import "./index.less";
const ProcessTemplate = () => {
  const eventDesignRef = useRef<any>(null);
  const [tableId, setTableId] = useState<any>("");
  const [isTried, setIsTried] = useState<any>(false);
  const [current, setCurrent] = useState<any>(0);
  const [promoterDrawer, setPromoter] = useState<any>(false);
  const [flowPermission, setFlowPermission] = useState<any>([]);
  const [approverConfig, setApproverConfig] = useState<any>([]);
  const [copyerConfig, setCopyerConfig] = useState<any>([]);
  const [conditionsConfig, setConditionsConfig] = useState<any>([]);
  const [approverDrawer, setApprover] = useState<any>(false);
  const [copyerDrawer, setCopyer] = useState<any>(false);
  const [robotDrawer, setRobot] = useState<any>(false);
  const [conditionDrawer, setCondition] = useState<any>(false);
  const [flowPermission1, setFlowPermission1] = useState<any>([]);
  const [robotConfig, setRobotConfig] = useState<any>([]);
  const [conditionsConfig1, setConditionsConfig1] = useState<any>({
    conditionNodes: [],
  });
  const store = {
    promoterDrawer,
    flowPermission1,
    approverDrawer,
    copyerDrawer,
    robotDrawer,
    setRobot,
    conditionDrawer,
    conditionsConfig1,
    conditionsConfig,
    setCondition,
    copyerConfig,
    setCopyerConfig,
    setCopyer,
    approverConfig,
    setConditionsConfig1,
    setFlowPermission1,
    setConditionsConfig,
    setPromoter,
    setApprover,
    flowPermission,
    setFlowPermission,
    setApproverConfig,
    robotConfig,
    setRobotConfig,
  };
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
  const [open, setOpen] = useState(false);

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
            onFinish={(values) => {
              console.log(eventDesignRef.current?.getNodes());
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
                name="name"
                label="模板名称"
                width="md"
                tooltip="最长为 24 位，用于标定的唯一 id"
                placeholder="请输入名称"
                rules={[{ required: true }]}
              />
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
                  setTableId={setTableId}
                  setIsTried={setIsTried}
                  {...store}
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
