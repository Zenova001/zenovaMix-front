import OrganizationApi from "@/api/methods/organization";
import MyIcon from "@/components/MyIcon";
import { convertToTree } from "@/utils/hierarchy";
import { PlusOutlined } from "@ant-design/icons";
import {
  DrawerForm,
  ProCard,
  ProForm,
  ProFormDigit,
  ProFormRadio,
  ProFormSwitch,
  ProFormText,
  ProTable,
} from "@ant-design/pro-components";
import { Button, Form, message, Tree, Upload } from "antd";
import { useEffect, useRef, useState } from "react";
import "./index.less";

const OrganizationPeople = () => {
  // 表格列
  const columns: any = [
    {
      title: "用户名",
      dataIndex: "userName",
      key: "userName",
      width: 200,
      fixed: "left",
    },
    {
      title: "编号",
      dataIndex: "code",
      key: "code",
      width: 100,
    },
    {
      title: "手机号",
      dataIndex: "phone",
      key: "phone",
      width: 200,
    },
    {
      title: "登录名",
      dataIndex: "loginName",
      key: "loginName",
      width: 200,
    },
    {
      title: "邮箱",
      dataIndex: "email",
      key: "email",
      width: 200,
    },
    {
      title: "可查看机密文件等级",
      dataIndex: "documentConfidentialityLevel",
      key: "documentConfidentialityLevel",
      width: 200,
    },
    {
      title: "性别",
      dataIndex: "sex",
      key: "sex",
      render: (sex: string) => {
        return sex === "Man" ? (
          <MyIcon iconName="nova-Male-" color="#007AFF" />
        ) : (
          <MyIcon iconName="nova-Female-" color="#FF4D4F" />
        );
      },
      width: 80,
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      width: 80,
      render: (status: string) => {
        return status === "ENABLED" ? (
          <div className="flex items-center">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="ml-2 text-sm font-medium text-green-600">
              启用
            </span>
          </div>
        ) : (
          <div className="flex items-center">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="ml-2 text-sm font-medium text-red-600">禁用</span>
          </div>
        );
      },
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      width: 200,
    },
    {
      title: "更新时间",
      dataIndex: "updateTime",
      key: "updateTime",
      width: 200,
    },
  ];
  const tableRef = useRef<any>(null);
  // 组织层级关系
  const [hierarchy, setHierarchy] = useState<any>([]);

  // 编辑行数据
  const [editPeopleRecord, setEditPeopleRecord] = useState<any>(null);
  // 表格请求
  const getPeoplePageList = async (params: any) => {
    const res: any = await OrganizationApi.getPeoplePageList(params);
    return {
      list: res.data?.list || [],
      total: res.data?.total || 0,
    };
  };
  // 获取组织人员层级关系
  const getHierarchy = async () => {
    const res: any = await OrganizationApi.getHierarchy();
    // 转换为树形结构
    const treeData = convertToTree(
      res?.data?.systemHierarchyContainerList || []
    );

    setHierarchy(treeData || []);
  };
  useEffect(() => {
    getHierarchy();
  }, []);
  return (
    <div className="w-full h-full overflow-hidden people-box">
      <ProCard title="组织层级" headerBordered split="vertical">
        <ProCard colSpan="20%" className="hierarchy-box">
          <Tree
            showLine
            treeData={hierarchy}
            fieldNames={{
              title: "hierarchyName",
              children: "children",
              key: "previousHierarchyId",
            }}
          />
        </ProCard>
        <ProCard className="overflow-hidden w-full">
          <ProTable
            actionRef={tableRef}
            columns={columns}
            cardBordered
            request={async (params: any, sort, filter) => {
              const res: any = await OrganizationApi.getPeoplePageList({
                page: params.current,
                size: params.pageSize,
                filterConditionList: [],
              });
              if (res.code !== "200") {
                return {
                  list: [],
                  total: 0,
                  success: false,
                };
              }
              return {
                data: res?.data?.list || [],
                total: res?.data?.total || 0,
                success: true,
              };
            }}
            scroll={{ x: 0 }}
            editable={{
              type: "multiple",
            }}
            pagination={{
              showSizeChanger: true,
            }}
            columnsState={{
              persistenceKey: "pro-table-singe-demos",
              persistenceType: "localStorage",
            }}
            rowKey="id"
            search={{
              labelWidth: "auto",
            }}
            options={{
              fullScreen: true,
            }}
            toolbar={{
              title: "人员管理",
              actions: [
                <DrawerForm
                  title="添加人员"
                  trigger={
                    <Button type="primary">
                      <PlusOutlined />
                      人员
                    </Button>
                  }
                  drawerProps={{
                    destroyOnHidden: true,
                    closable: false,
                  }}
                  onFinish={async (formData: Record<string, any>) => {
                    const res: any = await OrganizationApi.addPeople(formData);
                    if (res.code !== "200") {
                      message.error(res.msg || "添加失败");
                      return;
                    }
                    message.success(res.msg || "添加成功");
                    // 刷新表格数据
                    tableRef.current?.reload();
                    return true;
                  }}
                >
                  <ProForm.Group>
                    <ProFormText
                      name="userName"
                      width="md"
                      label="用户名"
                      rules={[{ required: true, message: "请输入手机号" }]}
                    />
                    <ProFormText
                      name="phone"
                      width="md"
                      label="手机号"
                      rules={[
                        { required: true, message: "请输入手机号" },
                        {
                          pattern: /^1[3456789]\d{9}$/,
                          message: "请输入正确的手机号",
                        },
                      ]}
                    />
                  </ProForm.Group>
                  <ProForm.Group>
                    <ProFormText
                      name="email"
                      width="md"
                      label="邮箱"
                      rules={[
                        { required: true, message: "请输入邮箱" },
                        {
                          pattern:
                            /^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/,
                          message: "请输入正确的邮箱",
                        },
                      ]}
                    />
                    <ProFormText
                      name="loginName"
                      width="md"
                      label="登录名"
                      rules={[{ required: true, message: "请输入登录名" }]}
                    />
                  </ProForm.Group>
                  <ProForm.Group>
                    <ProFormText
                      name="code"
                      width="md"
                      label="工号"
                      rules={[
                        { required: true, message: "请输入工号" },
                        {
                          pattern: /^[A-Za-z0-9]+$/,
                          message: "请输入正确的工号",
                        },
                      ]}
                    />
                    <ProFormRadio.Group
                      name="sex"
                      width="md"
                      label="性别"
                      options={[
                        {
                          label: (
                            <>
                              <div className="flex items-center gap-2">
                                <MyIcon iconName="nova-Male-" color="#007AFF" />
                                男
                              </div>
                            </>
                          ),
                          value: "Man",
                        },
                        {
                          label: (
                            <>
                              <div className="flex items-center gap-2">
                                <MyIcon
                                  iconName="nova-Female-"
                                  color="#FF4D4F"
                                />
                                女
                              </div>
                            </>
                          ),
                          value: "Woman",
                        },
                      ]}
                    />
                  </ProForm.Group>
                  <ProFormDigit
                    name="documentConfidentialityLevel"
                    width="md"
                    label="可查看文档机密等级"
                  />
                  <Form.Item name="avatarImgUrl" label="头像">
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
                    >
                      <PlusOutlined />
                    </Upload>
                  </Form.Item>
                </DrawerForm>,
              ],
            }}
            onRow={(record) => ({
              onDoubleClick: () => {
                setEditPeopleRecord(record);
              },
            })}
          />
          {/* 编辑行数据 */}
          <DrawerForm
            title="编辑人员"
            trigger={null}
            open={editPeopleRecord}
            drawerProps={{
              closable: false,
              destroyOnHidden: true,
              onClose: () => {
                setEditPeopleRecord(null);
              },
            }}
            onFinish={async (values) => {
              const res: any = await OrganizationApi.updatePeople({
                ...values,
                id: editPeopleRecord?.id,
                status: values?.status ? "ENABLED" : "DISABLED",
              });
              if (res.code === "200") {
                message.success("更新成功");
                setEditPeopleRecord(null);
                tableRef.current?.reload();
              }
            }}
          >
            <ProForm.Group>
              <ProFormText
                name="userName"
                width="md"
                label="用户名"
                rules={[{ required: true, message: "请输入手机号" }]}
                initialValue={editPeopleRecord?.userName}
              />
              <ProFormText
                name="phone"
                width="md"
                label="手机号"
                rules={[
                  { required: true, message: "请输入手机号" },
                  {
                    pattern: /^1[3456789]\d{9}$/,
                    message: "请输入正确的手机号",
                  },
                ]}
                initialValue={editPeopleRecord?.phone}
              />
            </ProForm.Group>
            <ProForm.Group>
              <ProFormText
                name="email"
                width="md"
                label="邮箱"
                rules={[
                  { required: true, message: "请输入邮箱" },
                  {
                    pattern:
                      /^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/,
                    message: "请输入正确的邮箱",
                  },
                ]}
                initialValue={editPeopleRecord?.email}
              />
              <ProFormText
                name="loginName"
                width="md"
                label="登录名"
                rules={[{ required: true, message: "请输入登录名" }]}
                initialValue={editPeopleRecord?.loginName}
              />
            </ProForm.Group>
            <ProForm.Group>
              <ProFormText
                name="code"
                width="md"
                label="工号"
                rules={[
                  { required: true, message: "请输入工号" },
                  {
                    pattern: /^[A-Za-z0-9]+$/,
                    message: "请输入正确的工号",
                  },
                ]}
                initialValue={editPeopleRecord?.code}
              />
              <ProFormRadio.Group
                name="sex"
                width="md"
                label="性别"
                initialValue={editPeopleRecord?.sex}
                options={[
                  {
                    label: (
                      <>
                        <div className="flex items-center gap-2">
                          <MyIcon iconName="nova-Male-" color="#007AFF" />男
                        </div>
                      </>
                    ),
                    value: "Man",
                  },
                  {
                    label: (
                      <>
                        <div className="flex items-center gap-2">
                          <MyIcon iconName="nova-Female-" color="#FF4D4F" />女
                        </div>
                      </>
                    ),
                    value: "Woman",
                  },
                ]}
              />
            </ProForm.Group>
            <ProForm.Group>
              <ProFormDigit
                name="documentConfidentialityLevel"
                width="md"
                label="可查看文档机密等级"
                initialValue={Number(
                  editPeopleRecord?.documentConfidentialityLevel
                )}
              />
              <ProFormSwitch
                name="status"
                width="md"
                label="状态"
                initialValue={
                  editPeopleRecord?.status === "ENABLED" ? true : false
                }
                checkedChildren="启用"
                unCheckedChildren="禁用"
              />
            </ProForm.Group>
            <Form.Item name="avatarImgUrl" label="头像">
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
              >
                <PlusOutlined />
              </Upload>
            </Form.Item>
          </DrawerForm>
        </ProCard>
      </ProCard>
    </div>
  );
};
export default OrganizationPeople;
