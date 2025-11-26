import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import MyIcon from "@/components/MyIcon";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import {
  ProForm,
  ProFormCheckbox,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  StepsForm,
} from "@ant-design/pro-components";
import { Button, Carousel, Divider } from "antd";
import { useRef, useState } from "react";
const Agent = () => {
  const [hideAddApp, setHideAddApp] = useState<boolean>(false);

  const carouselRef = useRef<any>(null);
  const [systemVariables, setSystemVariables] = useState<any>([]);
  const [userInputVariables, setUserInputVariables] = useState<any>([]);
  const assistant = [
    {
      icon: "@/assets/svg/ai-1.svg",
      name: "工单灵眸",
      introduce: "自动关联设备手册+故障库，实时推荐维修方案",
    },
    {
      icon: "@/assets/svg/ai-1.svg",
      name: "合同闪电审",
      introduce: "NLP解析合同条款+历史诉讼数据，风险条款秒级标红",
    },
    {
      icon: "@/assets/svg/ai-1.svg",
      name: "财报哨兵",
      introduce: "抓取财务系统数据，自动生成现金流预警报告",
    },
    {
      icon: "@/assets/svg/ai-1.svg",
      name: "销冠罗盘",
      introduce: "融合CRM数据+市场情报，动态推荐高潜客户",
    },
    {
      icon: "@/assets/svg/ai-1.svg",
      name: "库存先知",
      introduce: "关联销售/生产数据，预测备件短缺智能触发采购单",
    },
  ];
  return (
    <>
      <Carousel effect="fade" dots={false} ref={carouselRef}>
        <div className="w-full min-h-[500px]">
          <div className="flex gap-2 justify-end mb-4">
            <div className="flex items-center gap-3 bg-gray-100 px-2 py-1 rounded-full hover:text-gray-900">
              <input
                placeholder="输入名称来搜索"
                className="outline-none text-xs bg-transparent w-full p-1"
                onFocus={() => setHideAddApp(true)}
                onBlur={() => setHideAddApp(false)}
              />
            </div>
            <div>
              <Button
                type="primary"
                onClick={() => carouselRef.current?.next()}
              >
                创建智能体
              </Button>
            </div>
          </div>
          {/* <!-- 智能体列表 --> */}
          <div className="grid grid-cols-5 gap-2">
            {assistant.map((item, index) => (
              <div className="px-4 py-2 border rounded-md shadow-md flex gap-4 cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* <!-- 智能体图标 --> */}
                <div className="flex items-center w-10">
                  <img src="" alt="" />
                </div>
                <div className="flex-1">
                  <h1 className="text-[#303133] font-[sans]">
                    {item?.name ?? ""}
                  </h1>
                  <p className="text-sm text-ellipsis line-clamp-2 mt-1 font-[MiSans-Normal]">
                    {item?.introduce ?? ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          {/*  页面标题 */}
          <header className="bg-white dark:bg-gray-800 shadow-sm p-1">
            <div
              className="text-sm text-gray-600 dark:text-gray-400 cursor-pointer "
              onClick={() => carouselRef.current?.prev()}
            >
              <MyIcon iconName="nova-fanhui" />
              返回
            </div>
            <div className="container mx-auto px-4 py-6">
              <h1 className="text-2xl font-bold">智能体配置向导</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                创建和配置自定义AI智能体的分步指南
              </p>
            </div>
          </header>
          <div className="shadow-sm bg-gray-50 dark:bg-gray-800 p-4">
            <StepsForm<{
              name: string;
            }>
              formProps={{
                validateMessages: {
                  required: "此项为必填项",
                },
              }}
            >
              <StepsForm.StepForm<{
                name: string;
              }>
                name="base"
                title="基础信息"
              >
                <ProForm.Group>
                  <ProFormText
                    name="name"
                    label="租户ID"
                    width="md"
                    tooltip="最长为 24 位，用于标定的唯一 id"
                    placeholder="请输入名称"
                    rules={[{ required: true }]}
                  />
                  <ProFormText name="agentName" width="md" label="智能体名称" />
                </ProForm.Group>
                <ProForm.Group>
                  <ProFormText name="icon" width="md" label="智能体图标" />
                  <ProFormText name="icon" width="md" label="代理类型" />
                </ProForm.Group>
                <ProFormTextArea
                  name="remark"
                  label="描述"
                  width="xl"
                  placeholder="请输入备注"
                />
                <ProFormSelect
                  name="model"
                  label="状态"
                  width="xl"
                  options={[
                    {
                      label: "启用",
                      value: "enabled",
                    },
                    {
                      label: "禁用",
                      value: "disabled",
                    },
                  ]}
                />
              </StepsForm.StepForm>
              <StepsForm.StepForm<{
                checkbox: string;
              }>
                name="checkbox"
                title="模型配置"
                onFinish={async () => {
                  return true;
                }}
              >
                <ProForm.Group>
                  <ProFormText
                    name="embeddingModelName"
                    label="嵌入模型名称"
                    width="md"
                  />
                  <ProFormSelect
                    name="languageModelType"
                    label="语言模型类型"
                    width="md"
                  />
                </ProForm.Group>
                <ProForm.Group>
                  <ProFormText
                    name="languageModelName"
                    width="md"
                    label="语言模型名称"
                  />
                  <ProFormText
                    name="languageModelUrl"
                    width="md"
                    label="语言模型URL"
                  />
                </ProForm.Group>
                <ProForm.Group>
                  <ProFormText
                    name="languageModelPort"
                    width="md"
                    label="语言模型端口"
                  />
                  <ProFormText
                    name="languageModelApiKey"
                    width="md"
                    label="语言模型API密钥"
                  />
                </ProForm.Group>

                <ProForm.Group>
                  <ProFormDigit
                    name="maxRetries"
                    width="sm"
                    label="最大重试次数"
                  />
                  <ProFormDigit
                    name="maxTokens"
                    width="sm"
                    label="最大生成长度"
                  />
                  <ProFormDigit
                    name="maxTopTokens"
                    width="sm"
                    label="限制候选词数量"
                  />
                </ProForm.Group>
                <ProForm.Group>
                  <ProFormDigit
                    name="topP"
                    width="sm"
                    label="控制候选词累积概率"
                  />
                  <ProFormDigit
                    name="temperature"
                    width="sm"
                    label="随机性调整
"
                  />
                  <ProFormDigit name="timeout" width="sm" label="超时（秒）" />
                </ProForm.Group>
                <ProFormText name="remark" width="xl" label="停止词" />
              </StepsForm.StepForm>
              <StepsForm.StepForm name="functionTemplates" title="功能与模板">
                <ProForm.Group>
                  <ProFormText
                    name="searXNGUrl"
                    label="SearXNG搜索引擎URL"
                    width="md"
                  />
                  <ProFormText
                    name="searXNGUrl"
                    label="聊天记忆存储数量"
                    width="md"
                  />
                </ProForm.Group>
                <ProForm.Group>
                  <ProFormCheckbox.Group
                    name="enableSearXNG"
                    width="md"
                    options={[
                      {
                        label: "启用联网搜索",
                        value: true,
                      },
                    ]}
                  />
                  <ProFormCheckbox.Group
                    name="enableMemory"
                    width="md"
                    options={[
                      {
                        label: "启用记忆存储（历史记忆将会持久化）",
                        value: true,
                      },
                    ]}
                  />
                </ProForm.Group>
                <ProForm.Group>
                  <ProFormCheckbox.Group
                    name="enableStream"
                    width="md"
                    options={[
                      {
                        label: "启用流式输出",
                        value: true,
                      },
                    ]}
                  />
                  <ProFormSelect
                    label="部署分组策略"
                    name="remark"
                    width="md"
                    options={[
                      {
                        value: "1",
                        label: "否",
                      },
                      { value: "2", label: "是（不使用流式输出）" },
                    ]}
                  />
                </ProForm.Group>
                <ProFormSelect name="aiTool" width="xl" label="AI工具" />
                <ProFormTextArea
                  name="systemMessageTemplate"
                  width="xl"
                  label="系统消息模板"
                />
                <ProFormTextArea
                  name="userMessageTemplate"
                  width="xl"
                  label="用户消息模板"
                />
                <ProFormTextArea
                  name="structuredOutputTemplate"
                  width="xl"
                  label="结构化输出模板"
                />
              </StepsForm.StepForm>
              <StepsForm.StepForm name="contextVariables" title="上下文与变量">
                <ProFormCheckbox.Group
                  name="enableSearXNG"
                  width="xl"
                  options={[
                    {
                      label: "启用上下文",
                      value: true,
                    },
                  ]}
                />
                <Divider>变量配置</Divider>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-bold text-gray-800">
                      系统变量
                    </h3>
                    <Button
                      type="primary"
                      size="small"
                      onClick={() =>
                        setSystemVariables([...systemVariables, {}])
                      }
                    >
                      <PlusOutlined />
                      添加变量
                    </Button>
                  </div>
                  {systemVariables.map((item: any, index: number) => (
                    <div className="bg-gray-100 p-4 rounded-md">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-bold text-gray-800">
                          上下文变量#{index + 1}
                        </p>
                        <Button type="link" danger>
                          <DeleteOutlined />
                        </Button>
                      </div>
                      <ProForm.Group>
                        <ProFormText
                          name="contextVariables"
                          width="md"
                          label="展示名称"
                        />
                        <ProFormText
                          name="contextVariables"
                          width="md"
                          label="变量名称"
                        />
                      </ProForm.Group>
                      <ProForm.Group>
                        <ProFormText
                          name="contextVariables"
                          width="md"
                          label="默认值"
                        />
                        <ProFormSelect
                          name="contextVariables"
                          width="md"
                          label="是否使用组件"
                          options={[
                            {
                              value: "1",
                              label: "否",
                            },
                            { value: "2", label: "是" },
                          ]}
                        />
                      </ProForm.Group>
                      <ProForm.Group>
                        <ProFormSelect
                          name="contextVariables"
                          width="md"
                          label="是否必填"
                          options={[
                            {
                              value: "1",
                              label: "否",
                            },
                            { value: "2", label: "是" },
                          ]}
                        />
                        <ProFormText
                          name="contextVariables"
                          width="md"
                          label="组件信息"
                        />
                      </ProForm.Group>
                    </div>
                  ))}
                </div>
                <div className="mb-2">
                  <div className="flex justify-between items-center my-2">
                    <h3 className="text-lg font-bold text-gray-800">
                      用户输入变量
                    </h3>
                    <Button
                      type="primary"
                      size="small"
                      onClick={() =>
                        setUserInputVariables([...userInputVariables, {}])
                      }
                    >
                      <PlusOutlined />
                      添加变量
                    </Button>
                  </div>
                  {userInputVariables.map((item: any, index: number) => (
                    <div className="bg-gray-100 p-4 rounded-md">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-bold text-gray-800">
                          上下文变量#{index + 1}
                        </p>
                        <Button type="link" danger>
                          <DeleteOutlined />
                        </Button>
                      </div>
                      <ProForm.Group>
                        <ProFormText
                          name="contextVariables"
                          width="md"
                          label="展示名称"
                        />
                        <ProFormText
                          name="contextVariables"
                          width="md"
                          label="变量名称"
                        />
                      </ProForm.Group>
                      <ProForm.Group>
                        <ProFormText
                          name="contextVariables"
                          width="md"
                          label="默认值"
                        />
                        <ProFormSelect
                          name="contextVariables"
                          width="md"
                          label="是否使用组件"
                          options={[
                            {
                              value: "1",
                              label: "否",
                            },
                            { value: "2", label: "是" },
                          ]}
                        />
                      </ProForm.Group>
                      <ProForm.Group>
                        <ProFormSelect
                          name="contextVariables"
                          width="md"
                          label="是否必填"
                          options={[
                            {
                              value: "1",
                              label: "否",
                            },
                            { value: "2", label: "是" },
                          ]}
                        />
                        <ProFormText
                          name="contextVariables"
                          width="md"
                          label="组件信息"
                        />
                      </ProForm.Group>
                    </div>
                  ))}
                </div>
              </StepsForm.StepForm>
              <StepsForm.StepForm name="hrupVariables" title="HRUP关系与确认">
                <h3 className="text-lg font-bold text-gray-800">
                  HRUP关系与确认
                </h3>
                <AddressBook />
              </StepsForm.StepForm>
            </StepsForm>
          </div>
        </div>
      </Carousel>
    </>
  );
};
export default Agent;
