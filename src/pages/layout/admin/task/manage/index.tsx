import taskApi from "@/api/methods/task";
import { PlusOutlined } from "@ant-design/icons";
import {
  ModalForm,
  PageContainer,
  ProForm,
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormDateTimeRangePicker,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from "@ant-design/pro-components";
import { Button, Form, Tag } from "antd";
export const EXECUTOR_TYPE: Record<string, string> = {
  1: "单机执行",
  2: "广播执行",
  3: "Map执行",
  4: "MapReduce执行",
};
export const PROCESSOR_TYPE: Record<string, string> = {
  1: "内建",
  4: "外置",
};
export const TIME_EXPRESSION_TYPE: Record<string, string> = {
  1: "API",
  2: "CRON",
  3: "固定频率",
  4: "固定延迟",
  5: "工作流",
  11: "每日固定间隔",
};
const columns = [
  {
    title: "任务名称",
    dataIndex: "jobName",
    ellipsis: true,
  },
  {
    title: "定时信息",
    dataIndex: "timeExpressionType",
    render: (_: any, row: any) => (
      <Tag>{TIME_EXPRESSION_TYPE[row.timeExpressionType]}</Tag>
    ),
  },
  {
    title: "执行类型",
    dataIndex: "executeType",
    render: (_: any, row: any) => <Tag>{EXECUTOR_TYPE[row.executeType]}</Tag>,
  },
  {
    title: "处理器类型",
    dataIndex: "processorType",
    render: (_: any, row: any) => (
      <Tag>{PROCESSOR_TYPE[row.processorType]}</Tag>
    ),
  },
  {
    title: "状态",
    dataIndex: "status",
    valueEnum: {
      ENABLED: { text: "启用", status: "Success" },
      DISABLED: { text: "停用", status: "Default" },
    },
    render: (_: any, row: any) => (
      <Tag color={row.status ? "success" : "default"}>
        {row.status ? "启用" : "停用"}
      </Tag>
    ),
  },
  {
    title: "创建时间",
    dataIndex: "createTime",
    valueType: "dateTime",
  },
  {
    title: "更新时间",
    dataIndex: "updateTime",
    valueType: "dateTime",
  },
  {
    title: "操作",
    dataIndex: "operation",
    width: 200,
    search: false,
    render: (_: any, row: any) => (
      <>
        <Button type="link">编辑</Button>
        <Button type="link">运行</Button>
        <Button type="link" danger>
          删除
        </Button>
      </>
    ),
  },
];

const TaskManage = () => {
  return (
    <PageContainer>
      <ProTable
        columns={columns}
        toolbar={{
          title: "任务管理",
          actions: [
            <ModalForm
              title="新增任务"
              width={900}
              grid
              colProps={{ span: 12 }}
              onFinish={async (values) => {
                console.log(values);

                // const res = await taskApi.addTask(values);

                return true;
              }}
              trigger={
                <Button type="primary">
                  <PlusOutlined /> 任务
                </Button>
              }
            >
              {/* ===== 基础信息 ===== */}
              <ProFormText
                name="jobName"
                label="任务名称"
                rules={[{ required: true }]}
              />

              <ProFormText name="jobDescription" label="任务描述" />

              <ProFormTextArea
                name="jobParams"
                label="任务参数"
                colProps={{ span: 24 }}
              />

              {/* ===== 定时信息 ===== */}
              <ProFormSelect
                name="timeExpressionType"
                label="定时信息"
                valueEnum={TIME_EXPRESSION_TYPE}
              />
              <ProFormDependency name={["timeExpressionType"]}>
                {({ timeExpressionType }) => (
                  <>
                    {timeExpressionType == 2 && (
                      <ProFormText
                        name="timeExpression"
                        label="时间表达式"
                        placeholder="如：0 */5 * * * ?"
                      />
                    )}
                    {timeExpressionType == 11 && (
                      <ModalForm
                        title="每日固定间隔"
                        width="60%"
                        grid
                        colProps={{ span: 12 }}
                        onFinish={async (values) => {
                          console.log(values);

                          return true;
                        }}
                        trigger={
                          <Form.Item label=" ">
                            <Button type="primary">
                              <PlusOutlined /> 每日固定间隔
                            </Button>
                          </Form.Item>
                        }
                      >
                        <ProFormText name="timeExpression" label="时间间隔" />
                        <ProForm.Group>
                          <ProFormDatePicker
                            width="md"
                            name="startTime"
                            label="开始时间"
                          />
                          <ProFormDatePicker
                            width="md"
                            name="endTime"
                            label="结束时间"
                          />
                        </ProForm.Group>

                        <ProFormCheckbox.Group
                          label="星期范围"
                          name="weekDays"
                          options={[
                            { label: "周一", value: "1" },
                            { label: "周二", value: "2" },
                            { label: "周三", value: "3" },
                            { label: "周四", value: "4" },
                            { label: "周五", value: "5" },
                            { label: "周六", value: "6" },
                            { label: "周日", value: "0" },
                          ]}
                        />
                      </ModalForm>
                    )}
                  </>
                )}
              </ProFormDependency>

              <ProFormDateTimeRangePicker
                name="lifecycle"
                label="生命周期"
                colProps={{ span: 24 }}
              />

              {/* ===== 执行配置 ===== */}
              <ProFormSelect
                name="executeType"
                label="执行类型"
                valueEnum={EXECUTOR_TYPE}
              />

              <ProFormSelect
                name="processorType"
                label="处理器类型"
                valueEnum={PROCESSOR_TYPE}
              />
              <ProFormText name="executorInfo" label="执行器信息" />
              {/* ===== 运行时配置 ===== */}
              <ProFormSelect
                name="routeStrategy"
                label="分发策略"
                valueEnum={{
                  ROUND: "轮询",
                  RANDOM: "随机",
                }}
              />

              <ProFormDigit name="maxInstanceNum" label="最大实例数" min={0} />

              <ProFormDigit name="concurrency" label="单机线程并发度" min={1} />

              <ProFormDigit
                name="instanceTimeLimit"
                label="运行时间限制(秒)"
                min={0}
              />

              {/* ===== 重试配置 ===== */}
              <ProFormDigit
                name="instanceRetryNum"
                label="Instance 重试次数"
                min={0}
              />

              <ProFormDigit name="taskRetryNum" label="Task 重试次数" min={0} />

              {/* ===== 机器资源配置 ===== */}
              <ProFormDigit
                name="minCpuCores"
                label="最低 CPU 核心数"
                min={0}
              />

              <ProFormDigit
                name="minMemorySpace"
                label="最低内存(GB)"
                min={0}
              />

              <ProFormDigit
                name="minDiskSpace"
                label="最低磁盘空间(GB)"
                min={0}
              />

              {/* ===== 集群配置 ===== */}
              <ProFormText
                name="designatedWorkers"
                label="执行机器地址"
                colProps={{ span: 24 }}
              />

              <ProFormDigit
                name="maxWorkerCount"
                label="最大执行机器数量"
                min={0}
              />

              <ProFormDigit name="errorThreshold" label="错误阈值" />

              <ProFormDigit name="statWindow" label="统计窗口(s)" />

              <ProFormDigit name="silenceWindow" label="沉默窗口(s)" />

              {/* ===== 日志 & 高级 ===== */}
              <ProFormSelect
                name="logConfig"
                label="日志配置"
                valueEnum={{
                  ONLINE: "ONLINE",
                  OFFLINE: "OFFLINE",
                }}
              />

              <ProFormSelect
                name="tracker"
                label="TaskTracker 行为"
                valueEnum={{
                  DEFAULT: "默认",
                  STRICT: "严格",
                }}
              />
              <ProFormSwitch
                name="isZenovaSystem"
                label="是否 Zenova 系统任务"
              />
            </ModalForm>,
          ],
        }}
        request={async (params) => {
          const res: any = await taskApi.queryTaskList(params);
          return {
            data: res.data.list || [],
            total: res.data.total || 0,
          };
        }}
      />
    </PageContainer>
  );
};
export default TaskManage;
