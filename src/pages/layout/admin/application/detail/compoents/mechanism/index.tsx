import TemplateImport from "@/components/DynamicComponent/components/PC/TemplateImport";
import { DeleteOutlined } from "@ant-design/icons";
import {
  DrawerForm,
  ModalForm,
  ProCard,
  ProForm,
  ProFormDigit,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProTable,
} from "@ant-design/pro-components";
import { Button, Empty, Form, Segmented } from "antd";
import { useState } from "react";
import "./index.less";
const Mechanism = () => {
  const [serialNumber, setSerialNumber] = useState<
    {
      key: string;
      label: string;
    }[]
  >([]);
  const [hoverId, setHoverId] = useState<number | string>(-1);
  const [printForm] = Form.useForm();
  const [printMethod, setPrintMethod] = useState<string>("default");
  const [importAndExport, setImportAndExport] = useState<string>("import");
  const mechanismOptions = [
    {
      label: "导入模板",
      value: "import",
    },
    {
      label: "导出模板",
      value: "export",
    },
  ];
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

  return (
    <ProCard
      tabs={{
        items: [
          {
            key: "1",
            label: "编号机制",
            children: (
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
                                        serialNumber.filter(
                                          (_, i) => i !== index
                                        )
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
              </div>
            ),
          },
          {
            key: "2",
            label: "打印机制",
            children: (
              <div className="mechanism-print-box">
                <ProFormRadio.Group
                  label="打印方式"
                  name="printMethod"
                  width="md"
                  fieldProps={{
                    defaultValue: "default",
                    onChange: (e) => setPrintMethod(e.target.value),
                  }}
                  options={[
                    {
                      label: "自定义模板",
                      value: "custom",
                    },
                    {
                      label: "默认模板",
                      value: "default",
                    },
                  ]}
                />
                {printMethod === "custom" && (
                  <ProTable
                    columns={[
                      {
                        title: "打印模板名称",
                        dataIndex: "printTemplateName",
                      },
                      {
                        title: "打印方式",
                        dataIndex: "printMethod",
                      },
                      {
                        title: "创建时间",
                        dataIndex: "createTime",
                      },
                      {
                        title: "操作",
                        dataIndex: "operation",
                        hideInSearch: true,
                        render: (text, record) => (
                          <>
                            <Button type="link">编辑</Button>
                            <Button type="link" danger>
                              删除
                            </Button>
                          </>
                        ),
                      },
                    ]}
                    dataSource={[]}
                    toolBarRender={() => [
                      <ModalForm<{
                        name: string;
                        company: string;
                      }>
                        title="新增打印模板"
                        trigger={<Button type="primary">新增</Button>}
                        autoFocusFirstInput
                        initialValues={{
                          actionType: "",
                        }}
                        form={printForm}
                        modalProps={{
                          destroyOnHidden: true,
                          onCancel: () => console.log("run"),
                        }}
                        submitTimeout={2000}
                      >
                        <ProForm.Group>
                          <ProFormText
                            label="打印模板名称"
                            width="md"
                            name="printTemplateName"
                          />
                          <ProFormSelect
                            label="打印方式"
                            name="printMethod"
                            width="md"
                            fieldProps={{
                              defaultValue: "custom",
                            }}
                            options={[
                              {
                                label: "自定义模板",
                                value: "custom",
                              },
                              {
                                label: "书签",
                                value: "bookmark",
                              },
                            ]}
                          />
                        </ProForm.Group>
                        <TemplateImport width="md" name="printTemplate" />
                      </ModalForm>,
                    ]}
                    pagination={false}
                    search={{
                      labelWidth: 120,
                    }}
                    form={{ labelAlign: "left" }}
                  />
                )}
              </div>
            ),
          },
          {
            key: "3",
            label: "导入/导出机制",
            children: (
              <div className="mechanism-print-box">
                <Segmented<string>
                  options={mechanismOptions}
                  onChange={(value) => setImportAndExport(value)}
                />
                {importAndExport === "import" ? (
                  <div className="mt-2">
                    <ProTable
                      columns={[
                        {
                          title: "导入模板名称",
                          dataIndex: "importTemplateName",
                        },
                        {
                          title: "导入模板类型",
                          dataIndex: "importType",
                        },
                        {
                          title: "创建时间",
                          dataIndex: "createTime",
                        },
                        {
                          title: "操作",
                          dataIndex: "operation",
                          hideInSearch: true,
                          render: (text, record) => (
                            <>
                              <Button type="link">编辑</Button>
                              <Button type="link" danger>
                                删除
                              </Button>
                            </>
                          ),
                        },
                      ]}
                      dataSource={[]}
                      toolBarRender={() => [
                        <ModalForm<{
                          name: string;
                          company: string;
                        }>
                          title="新增导入模板"
                          trigger={<Button type="primary">新增</Button>}
                          autoFocusFirstInput
                          initialValues={{
                            actionType: "",
                          }}
                          form={printForm}
                          modalProps={{
                            destroyOnHidden: true,
                            onCancel: () => console.log("run"),
                          }}
                          submitTimeout={2000}
                        >
                          <ProForm.Group>
                            <ProFormText
                              label="导入模板名称"
                              width="md"
                              name="printTemplateName"
                            />
                            <ProFormSelect
                              label="打印方式"
                              name="printMethod"
                              width="md"
                              fieldProps={{
                                defaultValue: "custom",
                              }}
                              options={[
                                {
                                  label: "自定义模板",
                                  value: "custom",
                                },
                                {
                                  label: "书签",
                                  value: "bookmark",
                                },
                              ]}
                            />
                          </ProForm.Group>
                          <TemplateImport width="md" name="printTemplate" />
                        </ModalForm>,
                      ]}
                      pagination={false}
                      search={{
                        labelWidth: 120,
                      }}
                      form={{ labelAlign: "left" }}
                    />
                  </div>
                ) : (
                  <div className="mt-2">
                    <ProTable
                      columns={[
                        {
                          title: "导出模板名称",
                          dataIndex: "exportTemplateName",
                        },
                        {
                          title: "导出模板类型",
                          dataIndex: "exportType",
                        },
                        {
                          title: "创建时间",
                          dataIndex: "createTime",
                        },
                        {
                          title: "操作",
                          dataIndex: "operation",
                          hideInSearch: true,
                          render: (text, record) => (
                            <>
                              <Button type="link">编辑</Button>
                              <Button type="link" danger>
                                删除
                              </Button>
                            </>
                          ),
                        },
                      ]}
                      dataSource={[]}
                      toolBarRender={() => [
                        <ModalForm<{
                          name: string;
                          company: string;
                        }>
                          title="新增导出模板"
                          trigger={<Button type="primary">新增</Button>}
                          autoFocusFirstInput
                          initialValues={{
                            actionType: "",
                          }}
                          form={printForm}
                          modalProps={{
                            destroyOnHidden: true,
                            onCancel: () => console.log("run"),
                          }}
                          submitTimeout={2000}
                        >
                          <ProForm.Group>
                            <ProFormText
                              label="导出模板名称"
                              width="md"
                              name="exportTemplateName"
                            />
                            <ProFormSelect
                              label="导出模板类型"
                              name="exportType"
                              width="md"
                              fieldProps={{
                                defaultValue: "custom",
                              }}
                              options={[
                                {
                                  label: "自定义模板",
                                  value: "custom",
                                },
                                {
                                  label: "书签",
                                  value: "bookmark",
                                },
                              ]}
                            />
                          </ProForm.Group>
                          <TemplateImport width="md" name="printTemplate" />
                        </ModalForm>,
                      ]}
                      pagination={false}
                      search={{
                        labelWidth: 120,
                      }}
                      form={{ labelAlign: "left" }}
                    />
                  </div>
                )}
              </div>
            ),
          },
        ],
      }}
    >
      机制
    </ProCard>
  );
};
export default Mechanism;
