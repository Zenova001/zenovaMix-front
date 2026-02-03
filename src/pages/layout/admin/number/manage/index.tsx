import numberApi from "@/api/methods/number";
import CommonCodeEditor from "@/components/CodeEditor/CodeEditor/views/extend/CommonCodeEditor";
import Empty from "@/components/Empty";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import {
  DrawerForm,
  ModalForm,
  PageContainer,
  ProForm,
  ProFormDigit,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from "@ant-design/pro-components";
import { Button, Form, Space, message } from "antd";
import { useRef, useState } from "react";

// 定义接口类型
interface NumberManageRecord {
  tenantId?: number;
  id?: number;
  creator?: {
    id: number;
    name: string;
  };
  modifier?: {
    id: number;
    name: string;
  };
  createTime?: string;
  updateTime?: string;
  previousSequence?: number;
  sequenceFormatTemplate?: string;
  mixScriptNodes?: Array<{
    id: string;
    content: string;
  }>;
  description?: string;
  status?: string;
  serialNumberRuleName?: string;
  serialNumberRuleTag?: string;
}

const NumberManage = () => {
  // 控制新增弹窗的显隐
  const [addModalVisible, setAddModalVisible] = useState(false);
  const refreshRef = useRef<any>(null);

  // 表格列配置
  const columns: any = [
    {
      title: "上一序列值",
      dataIndex: "previousSequence",
      key: "previousSequence",
      valueType: "digit",
    },
    {
      title: "序列格式模板",
      dataIndex: "sequenceFormatTemplate",
      key: "sequenceFormatTemplate",
    },
    // {
    //   title: "混合脚本节点",
    //   dataIndex: "mixScriptNodes",
    //   key: "mixScriptNodes",
    //   valueType: "json",
    // },
    {
      title: "描述",
      dataIndex: "description",
      key: "description",
      valueType: "textarea",
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      valueType: "select",
      fieldProps: {
        options: [
          { label: "启用", value: "1" },
          { label: "禁用", value: "0" },
        ],
      },
    },
    {
      title: "编码规则名称",
      dataIndex: "serialNumberRuleName",
      key: "serialNumberRuleName",
    },
    {
      title: "编码规则标签",
      dataIndex: "serialNumberRuleTag",
      key: "serialNumberRuleTag",
    },
    {
      title: "创建人",
      dataIndex: "creator",
      key: "creator",
      valueType: "select",
      fieldProps: {
        options: [], // 可从接口获取创建人列表
      },
      render: (text: any) => text?.name || "-",
    },
    {
      title: "修改人",
      dataIndex: "modifier",
      key: "modifier",
      valueType: "select",
      fieldProps: {
        options: [], // 可从接口获取修改人列表
      },
      render: (text: any) => text?.name || "-",
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      valueType: "dateTime",
      hideInForm: true,
    },
    {
      title: "修改时间",
      dataIndex: "updateTime",
      key: "updateTime",
      valueType: "dateTime",
      hideInForm: true,
    },
    {
      title: "操作",
      key: "action",
      valueType: "option",
      render: (_: any, record: any) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              // 编辑逻辑（也可复用ModalForm，这里暂用ProTable内置编辑）
              message.info(`编辑ID为${record.id}的记录`);
            }}
          />
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={async () => {
              // 删除接口调用
              try {
                await fetch(`/api/serial-number-rules/${record.id}`, {
                  method: "DELETE",
                });
                message.success("删除成功");
                refreshRef?.current?.reload(); // 刷新表格
              } catch (error) {
                message.error("删除失败");
              }
            }}
          />
        </Space>
      ),
    },
  ];

  // 新增弹窗的表单配置
  const AddForm = () => {
    const list = [
      {
        key: "date",
        label: "日期",
      },
      {
        key: "time",
        label: "时间",
      },
      {
        key: "serial",
        label: "流水号",
      },
      {
        key: "constant",
        label: "常量",
      },
      {
        key: "custom",
        label: "自定义",
      },
    ];
    const [open, setOpen] = useState<boolean | any>(false);
    const [numberCodeScript, setNumberCodeScript] = useState({
      codeName: "",
      codeId: "",
      executionType: "",
      executeMethodName: "",
      scriptStr: "",
      scriptPrefixStr: "",
      scriptSuffixStr: "",
      codeDescription: "",
      contextSourceList: [
        {
          tenantId: 0,
          sourceName: "",
          sourceClass: "",
          sourceInstanceTable: "",
          sourceId: "",
          sourcePath: "",
          sourceObject: {},
          isTemplateToInstance: true,
          isTemplateDefinitionInstanceFormula: true,
        },
      ],
      staticPlaceholderMap: {},
      statiContextVariablesMap: {},
      createTime: "",
      updateTime: "",
      language: "",
      withNextNodeScriptResultLogic: "",
      nodeType: "",
      nodeOrder: 0,
      completeScriptStr: "",
    });
    const [hoverId, setHoverId] = useState<number | string>(-1);
    const [serialNumber, setSerialNumber] = useState<
      {
        key: string;
        label: string;
      }[]
    >([]);
    return (
      <ModalForm<NumberManageRecord>
        title="新增编码规则"
        open={addModalVisible}
        onOpenChange={setAddModalVisible}
        submitter={{
          resetButtonProps: { style: { display: "none" } },
          submitButtonProps: { children: "确认新增" },
        }}
        onFinish={async (values) => {
          try {
            // 调用新增接口
            await fetch("/api/serial-number-rules", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(values),
            });
            message.success("新增成功");
            setAddModalVisible(false);
            refreshRef?.current?.reload(); // 新增成功后刷新表格
          } catch (error) {
            message.error("新增失败，请重试");
          }
        }}
      >
        {/* 新增表单字段（只展示需要用户填写的字段，自动生成的字段隐藏） */}
        <ProForm.Group>
          <ProFormText
            width="md"
            name="serialNumberRuleName"
            label="编码规则名称"
            rules={[{ required: true, message: "请输入编码规则名称" }]}
          />
          <ProFormText
            name="serialNumberRuleTag"
            width="md"
            label="编码规则标签"
            rules={[{ required: true, message: "请输入编码规则标签" }]}
          />
        </ProForm.Group>
        <ProForm.Group>
          <ProFormSelect
            name="status"
            label="状态"
            width="md"
            options={[
              { label: "启用", value: "ENABLED" },
              { label: "禁用", value: "DISABLED" },
            ]}
            rules={[{ required: true, message: "请选择状态" }]}
          />
        </ProForm.Group>
        <Form.Item label="编号机制">
          <div className="flex flex-col border">
            {/* 工具库 */}
            <div className="flex flex-wrap gap-2 p-2">
              {list.map((item) => (
                <div
                  key={item?.key}
                  className="cursor-pointer hover:text-blue-400 transition-all"
                  onClick={() => setSerialNumber([...serialNumber, item])}
                >
                  {item?.label ?? ""}
                </div>
              ))}
            </div>
            {/* 自定义编号 */}
            <div className="bg-gray-100 flex p-2 justify-center items-center">
              <>
                {serialNumber.length ? (
                  serialNumber.map((item: any, index: number) => (
                    <>
                      <DrawerForm
                        title={`${item.label}属性`}
                        width={"25%"}
                        trigger={
                          <div
                            onMouseEnter={() => setHoverId(index)}
                            onMouseLeave={() => setHoverId("")}
                            className="p-4 border cursor-pointer border-transparent hover:border-blue-400 transition-all text-center relative"
                          >
                            {item.label}
                            {/* 移除按钮 */}
                            {hoverId === index && (
                              <div
                                className="cursor-pointer hover:text-red-400 bg-white p-1 border flex items-center justify-center transition-all absolute top-0 right-0 translate-x-1/2  -translate-y-1/2 rounded-full"
                                onClick={(e) => {
                                  e.stopPropagation();

                                  setSerialNumber(
                                    serialNumber.filter((_, i) => i !== index)
                                  );
                                }}
                              >
                                <DeleteOutlined />
                              </div>
                            )}
                          </div>
                        }
                        drawerProps={{
                          destroyOnHidden: true,
                          closable: false,
                        }}
                      >
                        {item?.key === "date" && (
                          <>
                            <ProFormSelect
                              label="区域设置(国家/地区)"
                              options={[
                                {
                                  label: "中国",
                                  value: "CN",
                                },
                                {
                                  label: "美国",
                                  value: "US",
                                },
                              ]}
                            />
                            <ProFormSelect
                              label="类型"
                              options={[
                                {
                                  label: "YYYY:MM:DD",
                                  value: "YYYY:MM:DD",
                                },
                                {
                                  label: "YYYY:MM:DD hh:mm:ss", // 修正了原有的hhh错误，应为hh
                                  value: "YYYY:MM:DD hh:mm:ss",
                                },
                                {
                                  label: "YYYY-MM-DD",
                                  value: "YYYY-MM-DD",
                                },
                                {
                                  label: "YYYY-MM-DD hh:mm:ss",
                                  value: "YYYY-MM-DD hh:mm:ss",
                                },
                                {
                                  label: "YYYY/MM/DD",
                                  value: "YYYY/MM/DD",
                                },
                                {
                                  label: "YYYY/MM/DD hh:mm:ss",
                                  value: "YYYY/MM/DD hh:mm:ss",
                                },
                                {
                                  label: "YYYY年MM月DD日",
                                  value: "YYYY年MM月DD日",
                                },
                                {
                                  label: "YYYY年MM月DD日 hh时mm分ss秒",
                                  value: "YYYY年MM月DD日 hh时mm分ss秒",
                                },
                                {
                                  label: "MM:DD:YYYY",
                                  value: "MM:DD:YYYY",
                                },
                                {
                                  label: "MM-DD-YYYY",
                                  value: "MM-DD-YYYY",
                                },
                                {
                                  label: "MM/DD/YYYY",
                                  value: "MM/DD/YYYY",
                                },
                                {
                                  label: "YYYYMMDD", // 紧凑格式
                                  value: "YYYYMMDD",
                                },
                                {
                                  label: "YYYYMMDDhhmmss", // 完整紧凑格式
                                  value: "YYYYMMDDhhmmss",
                                },
                              ]}
                            />
                          </>
                        )}
                        {item?.key === "time" && (
                          <>
                            <ProFormSelect
                              label="区域设置(国家/地区)"
                              options={[
                                {
                                  label: "中国",
                                  value: "CN",
                                },
                                {
                                  label: "美国",
                                  value: "US",
                                },
                              ]}
                            />
                            <ProFormSelect
                              label="类型"
                              options={[
                                {
                                  label: "HH:mm:ss", // 24小时制
                                  value: "HH:mm:ss",
                                },
                                {
                                  label: "hh:mm:ss A", // 12小时制带上午下午
                                  value: "hh:mm:ss A",
                                },
                                {
                                  label: "hh:mm A", // 12小时制带上午下午
                                  value: "hh:mm A",
                                },
                              ]}
                            />
                          </>
                        )}
                        {item?.key === "constant" && (
                          <ProFormText
                            placeholder="请输入常量"
                            label="常量值"
                          />
                        )}
                        {item?.key === "serial" && (
                          <>
                            <ProFormRadio.Group
                              label="累计周期"
                              options={[
                                {
                                  label: "不循环",
                                  value: "none",
                                },
                                {
                                  label: "按日",
                                  value: "day",
                                },
                                {
                                  label: "按月",
                                  value: "month",
                                },
                                {
                                  label: "按年",
                                  value: "year",
                                },
                              ]}
                            />
                            <ProFormDigit label="流水号长度" />
                            <ProFormDigit label="流水号起始编码" />
                          </>
                        )}
                        {item?.key === "custom" && (
                          <Button type="primary" onClick={() => setOpen(true)}>
                            自定义编号规则
                          </Button>
                        )}
                      </DrawerForm>
                      {index === serialNumber.length - 1 ? (
                        ""
                      ) : (
                        <span className="mx-2">—</span>
                      )}
                    </>
                  ))
                ) : (
                  <Empty description="暂无编号" />
                )}
              </>
            </div>
            {/* 编号展示 */}
            <div className=" p-2">预览:</div>
            <CommonCodeEditor
              openCodeEditor={open}
              setOpenCodeEditor={setOpen}
              // 静态上下文源列表
              staticContextSourceList={
                numberCodeScript?.contextSourceList || []
              }
              // 尽量不要以太简单的内容作为脚本前缀或后缀，免得在编辑代码过程中出现不可写入的问题
              mixScriptNode={numberCodeScript}
              submitCallback={(newMixScriptNode: any) => {
                setOpen(false);
              }}
              checkCodeCallback={(
                code: string,
                logger: (...message: any) => void,
                mixScriptNode: any,
                contextSourceList: any
              ) => {
                if (
                  mixScriptNode?.language === "typescript" ||
                  mixScriptNode?.language === "tsx"
                ) {
                  const compileTypeScriptUtils = "";
                  // logger(code, 'success');
                  // compileTypeScriptUtils
                  //   .comprehensiveTsCheck(code)
                  //   .then((validationResult) => {
                  //     logger(
                  //       JSON.stringify(validationResult),
                  //       validationResult?.isValid ? "success" : "error"
                  //     );
                  //   });
                } else if (mixScriptNode?.language === "java") {
                  // 请求/api/restful/script/mixScriptExecution/validateMixScriptNodeScript
                }
              }}
              dependencyCallbackFunction={{}}
            />
          </div>
        </Form.Item>

        <ProFormText
          name="sequenceFormatTemplate"
          label="序列格式模板"
          rules={[{ required: true, message: "请输入序列格式模板" }]}
        />

        <ProFormTextArea
          name="description"
          label="描述"
          placeholder="请输入编码规则的描述信息"
        />
      </ModalForm>
    );
  };

  return (
    <PageContainer>
      {/* 新增弹窗组件 */}
      <AddForm />
      <ProTable<NumberManageRecord>
        columns={columns}
        rowKey="id"
        search={{ labelWidth: 120 }}
        // 触发表格刷新
        actionRef={refreshRef}
        // 工具栏：新增按钮
        toolBarRender={() => [
          <Button
            type="primary"
            key="add"
            icon={<PlusOutlined />}
            onClick={() => setAddModalVisible(true)}
          >
            编码规则
          </Button>,
        ]}
        // 列表查询接口
        request={async (params) => {
          try {
            const response: any = await numberApi.getAllNumberRules({
              current: params.current,
              pageSize: params.pageSize,
              filterConditions: [],
            });
            return {
              success: response?.code === "200",
              data: response?.data?.list || [],
              total: response?.data?.total || 0,
            };
          } catch (error) {
            message.error("数据加载失败");
            return { data: [], total: 0 };
          }
        }}
      />
    </PageContainer>
  );
};

export default NumberManage;
