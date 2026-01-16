import { applicationApi, moduleApi } from "@/api/methods/application";
import fileApi from "@/api/methods/file";
import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import MyIcon from "@/components/MyIcon";
import { getBase64 } from "@/utils/image";
import { PlusOutlined } from "@ant-design/icons";
import {
  DrawerForm,
  PageContainer,
  ProForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from "@ant-design/pro-components";
import { Button, Form, Image, message, Modal, Upload, UploadFile } from "antd";
import { useEffect, useRef, useState } from "react";
import "./index.less";

const ApplicationManage = () => {
  const columns = [
    {
      title: "应用名称",
      dataIndex: "applicationName",
      key: "applicationName",
    },
    {
      title: "应用图标",
      dataIndex: "icon",
      key: "icon",
      render: (text: any, record: any) => (
        <Image src={`${process.env.IMG_URL}${record?.icon}`} width={60} />
      ),
    },
    {
      title: "应用描述",
      dataIndex: "applicationDescription",
      key: "applicationDescription",
      search: false,
    },
    {
      title: "应用状态",
      dataIndex: "status",
      key: "status",
      render: (text: any, record: any) =>
        record?.status === "ENABLED" ? (
          <div className="flex items-center">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="ml-2 text-sm font-medium text-green-600">
              上架
            </span>
          </div>
        ) : (
          <div className="flex items-center">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="ml-2 text-sm font-medium text-red-600">下架</span>
          </div>
        ),
    },

    {
      title: "所属模块",
      dataIndex: "relatedModule",
      key: "relatedModule",
      options: [
        {
          label: "系统应用",
          value: "system",
        },
        {
          label: "自定义应用",
          value: "custom",
        },
      ],
      render: (text: any, record: any) => text?.moduleName,
    },
    {
      title: "更新时间",
      dataIndex: "updateTime",
      key: "updateTime",
      search: false,
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      search: false,
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      search: false,
      render: (text: any, record: any) => (
        <>
          <DrawerForm
            title="编辑应用"
            width={"50%"}
            drawerProps={{
              destroyOnHidden: true,
              closable: false,
            }}
            onFinish={async (values: any) => {
              const res: any = await applicationApi.updateApplication({
                ...values,
                status: values.status ? "ENABLED" : "DISABLED",
                icon: icon || record?.icon,
                relatedModule: moduleList?.find(
                  (item: any) => item?.value === values?.relatedModule?.value
                ),
                id: record?.id,
              });
              if (res.code === "200") {
                message.success("更新成功");
                tableRef.current?.reload();
                return true;
              } else {
                message.error(res?.message || "更新失败");
                return false;
              }
            }}
            trigger={<Button type="link">编辑</Button>}
          >
            <ProForm.Group>
              <ProFormText
                name="applicationName"
                label="应用名称"
                width="md"
                tooltip="应用名称，用于标识应用，不可重复"
                placeholder="请输入名称"
                rules={[{ required: true }]}
                initialValue={record?.applicationName}
              />
              <ProFormSelect
                name="relatedModule"
                label="所属模块"
                initialValue={{
                  value: record?.relatedModule?.id,
                  label: record?.relatedModule?.moduleName,
                }}
                width="md"
                options={moduleList}
                fieldProps={{
                  onPopupScroll: () => setModulePage(modulePage + 1),
                  fieldNames: {
                    value: "id", // 选项的唯一标识字段（默认是key，这里映射到id）
                    label: "moduleName", // 选项的显示文本字段（默认是label，这里映射到name）
                  },
                  labelInValue: true,
                }}
              />
            </ProForm.Group>
            <ProFormTextArea
              name="applicationDescription"
              label="应用描述"
              placeholder="请输入应用描述"
              initialValue={record?.applicationDescription}
            />
            <ProForm.Group>
              <AddressBook
                name="viewPermissions"
                label="应用查看权限"
                width="md"
                placeholder="请选择可查看应用人员"
                initialValue={record?.viewPermissions}
              />
              <ProFormSwitch
                name="status"
                label="应用状态"
                width="md"
                initialValue={record?.status === "ENABLED" ? true : false}
                fieldProps={{
                  checkedChildren: "上架",
                  unCheckedChildren: "下架",
                }}
              />
            </ProForm.Group>
            <Form.Item label="应用图标" initialValue={record?.icon}>
              <Upload
                listType="picture-card"
                maxCount={1}
                name="icon"
                defaultFileList={
                  record?.icon
                    ? [
                        {
                          name: record?.icon,
                          uid: record?.icon,
                          url: `${process.env.IMG_URL}${record?.icon}`,
                        },
                      ]
                    : []
                }
                beforeUpload={(file: any) => {
                  const isImage = file.type.startsWith("image/");
                  if (!isImage) {
                    message.error("请上传图片文件");
                  }
                  return isImage;
                }}
                onChange={async (info: any) => {
                  const formData = new FormData();
                  formData.append("multipartFile", info.file);
                  const res: any = await fileApi.uploadSimpleImage(formData);
                  if (res.code === "200") {
                    setIcon(res?.data?.imageUrl || "");
                  }
                  setFileList(info.fileList);
                }}
                onPreview={handlePreview}
              >
                <PlusOutlined />
              </Upload>
              {previewImage && (
                <Image
                  wrapperStyle={{ display: "none" }}
                  preview={{
                    visible: previewOpen,
                    onVisibleChange: (visible: boolean) =>
                      setPreviewOpen(visible),
                    afterOpenChange: (visible: boolean) =>
                      !visible && setPreviewImage(""),
                  }}
                  src={previewImage}
                />
              )}
            </Form.Item>
          </DrawerForm>
          <Button
            danger
            type="link"
            onClick={() =>
              Modal.confirm({
                title: "确认删除吗？",
                okText: "确认",
                okType: "danger",
                onOk: async () => {
                  const res: any = await applicationApi.deleteApplication({
                    id: record?.id,
                  });
                  if (res.code === "200") {
                    message.success("删除应用成功");
                    tableRef.current?.reload();
                  }
                },
                onCancel: () => {
                  // 取消删除逻辑
                },
              })
            }
          >
            删除
          </Button>
        </>
      ),
    },
  ];
  const tableRef = useRef<any>(null);
  // 应用模块分页
  const [modulePage, setModulePage] = useState<number>(1);
  // 应用模块列表
  const [moduleList, setModuleList] = useState<any>([]);
  // 文件列表
  const [fileList, setFileList] = useState<any>([]);
  // 编辑应用图标
  const [icon, setIcon] = useState<string>("");
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const [previewImage, setPreviewImage] = useState<string>("");
  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as File);
    }
    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };
  // 获取所有应用模块信息
  const getAllApplicationModuleList = async (page: number) => {
    try {
      const res: any = await moduleApi.getApplicationModuleInfo({
        page: page,
        size: 10,
        filterConditionList: [],
      });

      if (res.code === "200") {
        setModuleList([...moduleList, ...res.data?.list]);
      }
    } catch (error) {
      message.error("获取应用模块失败");
    }
  };
  // 提交应用
  const handleSubmit = async (values: any) => {
    try {
      const formData = new FormData();
      formData.append("multipartFile", fileList[0]?.originFileObj as File);
      const data: any = await fileApi.uploadSimpleImage(formData);
      const res: any = await applicationApi.addApplication({
        ...values,
        icon: data?.data?.imageUrl ?? "",
        relatedModule: moduleList?.find(
          (item: any) => item?.value === values?.relatedModule
        ),
      });
      if (res.code === "200") {
        message.success("新增应用成功");
        tableRef.current?.reload();
        return true;
      } else {
        message.error(res?.message || "新增应用失败");
        return false;
      }
    } catch (error) {
      message.error("新增应用失败");
      return false;
    }
  };

  useEffect(() => {
    getAllApplicationModuleList(modulePage);
    return () => {
      setModulePage(1);
      setModuleList([]);
    };
  }, [modulePage]);
  return (
    <>
      <PageContainer>
        <ProTable
          actionRef={tableRef}
          columns={columns}
          toolbar={{
            title: "应用管理",
            actions: [
              <DrawerForm
                title="新增应用"
                width={"50%"}
                drawerProps={{
                  destroyOnHidden: true,
                  closable: false,
                }}
                onFinish={handleSubmit}
                trigger={
                  <Button type="primary" key="add">
                    <MyIcon iconName="nova-plus" /> 新增
                  </Button>
                }
              >
                <ProForm.Group>
                  <ProFormText
                    name="applicationName"
                    label="应用名称"
                    width="md"
                    tooltip="应用名称，用于标识应用，不可重复"
                    placeholder="请输入名称"
                    rules={[{ required: true }]}
                  />
                  <ProFormSelect
                    name="relatedModule"
                    label="所属模块"
                    width="md"
                    options={moduleList}
                    fieldProps={{
                      onPopupScroll: () => setModulePage(modulePage + 1),
                      fieldNames: {
                        value: "id", // 选项的唯一标识字段（默认是key，这里映射到id）
                        label: "moduleName", // 选项的显示文本字段（默认是label，这里映射到name）
                      },
                    }}
                  />
                </ProForm.Group>
                <ProFormTextArea
                  name="applicationDescription"
                  label="应用描述"
                  placeholder="请输入应用描述"
                />
                <AddressBook
                  name="viewPermissions"
                  label="应用查看权限"
                  placeholder="请选择可查看应用人员"
                />
                <Form.Item label="应用图标">
                  <Upload
                    listType="picture-card"
                    maxCount={1}
                    name="icon"
                    beforeUpload={(file: any) => {
                      const isImage = file.type.startsWith("image/");
                      if (!isImage) {
                        message.error("请上传图片文件");
                      }
                      return isImage;
                    }}
                    onChange={(info: any) => {
                      setFileList(info.fileList);
                    }}
                    onPreview={handlePreview}
                  >
                    <PlusOutlined />
                  </Upload>
                  {previewImage && (
                    <Image
                      wrapperStyle={{ display: "none" }}
                      preview={{
                        visible: previewOpen,
                        onVisibleChange: (visible: boolean) =>
                          setPreviewOpen(visible),
                        afterOpenChange: (visible: boolean) =>
                          !visible && setPreviewImage(""),
                      }}
                      src={previewImage}
                    />
                  )}
                </Form.Item>
              </DrawerForm>,
            ],
          }}
          pagination={{
            showSizeChanger: true,
          }}
          columnsState={{
            persistenceKey: "pro-table-singe-demos",
            persistenceType: "localStorage",
          }}
          rowKey="id"
          request={async (params, sort, filter) => {
            const res: any = await applicationApi.getApplicationInfoList({
              page: params.current,
              size: params.pageSize,
              filterConditionList: filter?.applicationName ?? [],
            });
            return {
              success: res?.code === "200",
              data: res.data?.list ?? [],
              total: res?.total ?? 0,
            };
          }}
        />
      </PageContainer>
    </>
  );
};
export default ApplicationManage;
