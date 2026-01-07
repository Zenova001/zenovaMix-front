import OrganizationApi from "@/api/methods/organization";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import {
  DrawerForm,
  ProForm,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from "@ant-design/pro-components";
import { Button, message, Modal } from "antd";
import { useEffect, useRef, useState } from "react";

const OrganizationPermission = () => {
  const tableRef = useRef<any>(null);
  // 权限类型
  const [permissionType, setPermissionType] = useState<string>("");
  // 选中的行数据
  const [selectedRow, setSelectedRow] = useState<any>(null);
  // 权限类别
  const [permissionCategories, setPermissionCategories] = useState<any>([]);
  const columns: any = [
    {
      title: "权限名称",
      dataIndex: "permissionName",
      key: "permissionName",
    },
    {
      title: "权限描述",
      dataIndex: "permissionDescription",
      key: "permissionDescription",
    },
    {
      title: "权限标签",
      dataIndex: "permissionTag",
      key: "permissionTag",
    },
    {
      title: "权限类别",
      dataIndex: "permissionCategory",
      key: "permissionCategory",
      renderFormItem: (item: any) => (
        <ProFormSelect
          options={permissionCategories.map((item: any) => ({
            label: item.categoryName,
            value: item.id,
          }))}
        />
      ),
    },
    {
      title: "权限类型",
      dataIndex: "permissionType",
      key: "permissionType",
      renderFormItem: (item: any) => (
        <ProFormSelect
          options={[
            { label: "系统URL权限", value: "SYSTEM_URL" },
            { label: "扩展URL权限", value: "EXTEND_URL" },
            { label: "系统属性权限", value: "SYSTEM_ATTRIBUTE" },
            { label: "扩展属性权限", value: "EXTEND_ATTRIBUTE" },
          ]}
        />
      ),
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      search: false,
      render: (text: string, record: any) => (
        <>
          <Button type="link" onClick={() => setPermissionType(record)}>
            <EditOutlined />
            编辑
          </Button>
          <Button
            type="link"
            danger
            onClick={() => {
              Modal.confirm({
                title: (
                  <p>
                    确认删除
                    <span className="text-red-500 px-2">
                      {record.permissionName}
                    </span>
                    权限吗？
                  </p>
                ),
                okText: "确认",
                okType: "danger",
                onOk: async () => {
                  const res: any = await OrganizationApi.deletePermission({
                    id: record.id,
                  });
                  if (res?.code === "200") {
                    message.success("删除成功");
                    tableRef.current?.reload();
                  } else {
                    message.error(res?.message || "删除失败");
                  }
                },
              });
            }}
          >
            <DeleteOutlined />
            删除
          </Button>
        </>
      ),
    },
  ];
  // 获取所有组织类别(根据类别划分)
  const getPermissionCategories = async () => {
    const res: any = await OrganizationApi.getCategoryList({
      hrupType: "permission",
    });
    if (res?.code === "200") {
      setPermissionCategories(res?.data?.hrupSimpleCategoryList || []);
    } else {
      message.error(res?.message || "获取失败");
    }
  };
  useEffect(() => {
    getPermissionCategories();
  }, []);
  return (
    <div className="overflow-hidden">
      <ProTable
        actionRef={tableRef}
        columns={columns}
        cardBordered
        request={async (params) => {
          const res: any = await OrganizationApi.getPermissionPageList({
            pageSize: params.pageSize,
            current: params.current,
            filterConditionList: [],
          });
          return {
            data: res?.data?.list || [],
            total: res?.data?.total || 0,
            success: res?.code === "200" || false,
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
          title: "权限管理",
          actions: [
            <DrawerForm
              title="添加组织权限"
              trigger={
                <Button type="primary">
                  <PlusOutlined />
                  权限
                </Button>
              }
              drawerProps={{
                destroyOnHidden: true,
                closable: false,
              }}
              onFinish={async (formData: Record<string, any>) => {
                const res: any = await OrganizationApi.addPermission(formData);
                if (res?.code === "200") {
                  message.success("添加成功");
                  tableRef.current?.reload();
                  return true;
                } else {
                  message.error(res?.message || "添加失败");
                  return false;
                }
              }}
            >
              <ProForm.Group>
                <ProFormText
                  name="permissionName"
                  width="md"
                  label="权限名称"
                  rules={[{ required: true, message: "请输入权限名称" }]}
                />
                <ProFormText name="permissionTag" width="md" label="权限标签" />
              </ProForm.Group>
              <ProForm.Group>
                <ProFormSelect
                  name="permissionType"
                  width="md"
                  label="权限类型"
                  options={[
                    { label: "系统URL权限", value: "SYSTEM_URL" },
                    { label: "扩展URL权限", value: "EXTEND_URL" },
                    { label: "系统属性权限", value: "SYSTEM_ATTRIBUTE" },
                    { label: "扩展属性权限", value: "EXTEND_ATTRIBUTE" },
                  ]}
                  fieldProps={{
                    onChange: (value: string) => setPermissionType(value),
                  }}
                  rules={[{ required: true, message: "请选择权限类型" }]}
                />
                <ProFormSelect
                  name="permissionCategory"
                  width="md"
                  label="权限类别"
                  options={permissionCategories.map((item: any) => ({
                    label: item.categoryName,
                    value: item.id,
                  }))}
                  rules={[{ required: true, message: "请选择权限类别" }]}
                />
              </ProForm.Group>
              {permissionType === "SYSTEM_URL" && (
                <ProForm.Group>
                  <ProFormText
                    name="permissionUrl"
                    width="md"
                    label="权限所控制的Url"
                  />
                </ProForm.Group>
              )}
              <ProFormTextArea name="permissionDescription" label="权限描述" />
            </DrawerForm>,
          ],
        }}
      />
      <DrawerForm
        title="更新组织权限"
        trigger={null}
        open={selectedRow}
        drawerProps={{
          destroyOnHidden: true,
          closable: false,
        }}
        onFinish={async (formData: Record<string, any>) => {
          const res: any = await OrganizationApi.updatePermission(formData);
          if (res?.code === "200") {
            message.success("更新成功");
            tableRef.current?.reload();
            return true;
          } else {
            message.error(res?.message || "更新失败");
            return false;
          }
        }}
      >
        <ProForm.Group>
          <ProFormText
            name="permissionName"
            width="md"
            label="权限名称"
            rules={[{ required: true, message: "请输入权限名称" }]}
          />
          <ProFormText name="permissionTag" width="md" label="权限标签" />
        </ProForm.Group>
      </DrawerForm>
    </div>
  );
};
export default OrganizationPermission;
