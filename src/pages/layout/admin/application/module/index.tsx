import { moduleApi } from "@/api/methods/application";
import fileApi from "@/api/methods/file";
import MyIcon from "@/components/MyIcon";
import { ImgUploadRes } from "@/type/img";
import { ApplicationModuleRes } from "@/type/module";
import { getBase64 } from "@/utils/image";
import { PlusOutlined } from "@ant-design/icons";
import {
  ModalForm,
  PageContainer,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProTable,
} from "@ant-design/pro-components";
import {
  Button,
  Form,
  Image,
  message,
  Modal,
  Space,
  Upload,
  UploadFile,
} from "antd";
import { useRef, useState } from "react";
const ApplicationModule = () => {
  const tableRef = useRef<any>(null);
  const columns = [
    {
      title: "模块名称",
      dataIndex: "moduleName",
      key: "moduleName",
    },

    {
      title: "模块图片",
      dataIndex: "icon",
      key: "icon",
      search: false,
      render: (text: any, record: any) => (
        <Image src={`http://192.168.10.99:8898${record?.icon}`} width={60} />
      ),
    },
    {
      title: "模块状态",
      dataIndex: "status",
      key: "status",
      renderFormItem: (formItemProps: any) => (
        <ProFormSelect
          options={[
            {
              label: "上架",
              value: "1",
            },
            {
              label: "下架",
              value: "0",
            },
          ]}
        />
      ),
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
        <Space>
          <ModalForm
            title="编辑模块"
            width={"30%"}
            modalProps={{
              destroyOnHidden: true,
              closable: false,
            }}
            submitTimeout={2000}
            trigger={<Button type="link">编辑</Button>}
            onFinish={async (values: any) => {
              try {
                const res: any = await moduleApi.updateApplicationModule({
                  ...values,
                  status: values?.status ? "ENABLED" : "DISABLED",
                  id: record?.id,
                });
                if (res?.code === "200") {
                  message.success(res?.message || "编辑成功");
                  tableRef.current?.reload();
                  return true;
                } else {
                  message.error(res?.message || "编辑失败");
                  return false;
                }
              } catch (err) {
                console.log(err);
                return false;
              }
            }}
          >
            <ProFormText
              name="moduleName"
              label="应用模块名称"
              tooltip="应用模块名称，用于标识应用模块，不可重复"
              placeholder="请输入名称"
              initialValue={record?.moduleName}
            />

            <Form.Item
              name="icon"
              label="应用模块图标"
              initialValue={record?.icon}
            >
              <Upload
                listType="picture-card"
                maxCount={1}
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
                fileList={
                  record?.icon
                    ? [
                        {
                          name: record?.moduleName,
                          uid: record?.id,
                          url: `http://192.168.10.99:8898${record?.icon}`,
                        },
                      ]
                    : []
                }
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
            <ProFormSwitch
              name="status"
              label="应用模块状态"
              width="md"
              placeholder="请输入状态"
              initialValue={record?.status === "ENABLED" ? true : false}
              fieldProps={{
                checkedChildren: "上架",
                unCheckedChildren: "下架",
              }}
            />
          </ModalForm>

          <Button
            danger
            type="link"
            onClick={() => {
              Modal.confirm({
                title: "确认删除该应用模块吗？",
                okText: "确认",
                okType: "danger",
                onOk: async () => {
                  const res: any = await moduleApi.deleteApplicationModule({
                    id: record?.id,
                  });
                  console.log(res);

                  if (res?.code === "200") {
                    message.success(res?.message ?? "删除应用模块成功");
                    // 刷新表格
                    tableRef.current?.reload();
                  } else {
                    message.error(res?.message ?? "删除应用模块失败");
                  }
                },
              });
            }}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];
  // 管理上传的文件列表
  const [fileList, setFileList] = useState<any>([]);
  // 管理最终提交的 icon 地址
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const [previewImage, setPreviewImage] = useState<string>("");
  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as File);
    }
    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };
  // 提交应用
  const handleSubmit = async (values: any) => {
    try {
      const formData = new FormData();
      formData.append("multipartFile", fileList[0]?.originFileObj);
      const data = (await fileApi.uploadSimpleImage(formData)) as ImgUploadRes;
      const res = (await moduleApi.addApplicationModule({
        ...values,
        icon: data?.data?.imageUrl ?? "",
      })) as ApplicationModuleRes;
      if (res?.code === "200") {
        message.success(res?.message ?? "新增应用模块成功");
        tableRef.current?.reload();
        // 不返回不会关闭弹框
        return true;
      } else {
        message.error(res?.message ?? "新增应用模块失败");
        return false;
      }
    } catch (error) {
      message.error("新增应用模块失败");
      return false;
    }
  };
  return (
    <>
      <PageContainer>
        <ProTable
          actionRef={tableRef}
          columns={columns}
          toolbar={{
            title: "应用模块管理",
            actions: [
              <ModalForm
                title="新增模块模块"
                width={"30%"}
                modalProps={{
                  destroyOnHidden: true,
                  closable: false,
                }}
                submitTimeout={2000}
                onFinish={handleSubmit}
                trigger={
                  <Button type="primary" key="add">
                    <MyIcon iconName="nova-plus" /> 新增
                  </Button>
                }
              >
                <ProFormText
                  name="moduleName"
                  label="应用模块名称"
                  width="md"
                  tooltip="应用模块名称，用于标识应用模块，不可重复"
                  placeholder="请输入名称"
                  rules={[{ required: true }]}
                />
                <Form.Item name="icon" label="应用模块图标">
                  <Upload
                    listType="picture-card"
                    maxCount={1}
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
              </ModalForm>,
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
            const res: any = await moduleApi.getApplicationModuleInfo({
              page: params.current,
              size: params.pageSize,
              filterConditionList: filter?.moduleName ?? [],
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
export default ApplicationModule;
