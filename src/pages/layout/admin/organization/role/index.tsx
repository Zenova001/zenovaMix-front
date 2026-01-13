import OrganizationApi from "@/api/methods/organization";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import {
  DrawerForm,
  ProForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from "@ant-design/pro-components";
import { Button, message, Modal } from "antd";
import { useEffect, useRef, useState } from "react";

const OrganizationRole = () => {
  const tableRef = useRef<any>(null);

  // 角色类别
  const [roleCategoryList, setRoleCategoryList] = useState<any>([]);
  // 获取所有的角色类型
  const getRoleCategoryList = async () => {
    const res: any = await OrganizationApi.getCategoryList({
      hrupType: "role",
    });
    if (res.code === "200") {
      setRoleCategoryList(res?.data?.hrupSimpleCategoryList || []);
    }
  };
  // 选中的角色
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const columns: any = [
    {
      title: "角色名称",
      dataIndex: "roleName",
      key: "roleName",
    },
    {
      title: "角色描述",
      dataIndex: "roleDescription",
      key: "roleDescription",
    },
    {
      title: "角色标签",
      dataIndex: "roleTag",
      key: "roleTag",
    },
    {
      title: "角色类别",
      dataIndex: "roleCategory",
      key: "roleCategory",
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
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
      title: "角色类型",
      dataIndex: "roleCategory",
      key: "roleCategory",
      renderFormItem: (item: any) => (
        <ProFormSelect
          options={roleCategoryList.map((item: any) => ({
            label: item.categoryName,
            value: item.id,
          }))}
        />
      ),
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      search: false,
      render: (text: any, record: any) => (
        <div>
          <Button type="link" onClick={() => setSelectedRow(record)}>
            <EditOutlined /> 编辑
          </Button>
          <Button
            type="link"
            danger
            onClick={() => {
              Modal.confirm({
                title: (
                  <p>
                    确认删除角色
                    <span className="text-red-500 px-2">
                      {record?.roleName}
                    </span>
                    吗？
                  </p>
                ),
                okText: "确认",
                okType: "danger",
                onOk: async () => {
                  const res: any = await OrganizationApi.deleteRole({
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
            <DeleteOutlined /> 删除
          </Button>
        </div>
      ),
    },
  ];
  useEffect(() => {
    getRoleCategoryList();
  }, []);
  return (
    <div className="overflow-hidden">
      <ProTable
        actionRef={tableRef}
        columns={columns}
        cardBordered
        request={async (params) => {
          const res: any = await OrganizationApi.getRolePageList({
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
              title="添加组织角色"
              trigger={
                <Button type="primary">
                  <PlusOutlined />
                  角色
                </Button>
              }
              drawerProps={{
                destroyOnHidden: true,
                closable: false,
              }}
              onFinish={async (formData: Record<string, any>) => {
                const res: any = await OrganizationApi.addRole({
                  ...formData,
                  status: formData.status ? "ENABLED" : "DISABLED",
                });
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
                  name="roleName"
                  width="md"
                  label="角色名称"
                  rules={[{ required: true, message: "请输入角色名称" }]}
                />
                <ProFormText name="roleTag" width="md" label="角色标签" />
              </ProForm.Group>
              <ProForm.Group>
                <ProFormSelect
                  name="roleCategory"
                  width="md"
                  label="角色类别"
                  options={roleCategoryList.map((item: any) => ({
                    label: item.categoryName,
                    value: item.id,
                  }))}
                  rules={[{ required: true, message: "请选择角色类型" }]}
                />
                <ProFormSwitch
                  name="status"
                  width="md"
                  label="状态"
                  checkedChildren="启用"
                  unCheckedChildren="停用"
                />
              </ProForm.Group>
              <ProFormTextArea name="roleDescription" label="角色描述" />
            </DrawerForm>,
          ],
        }}
      />
      {/* 编辑组织角色 */}
      <DrawerForm
        title="编辑组织角色"
        trigger={null}
        open={selectedRow !== null}
        drawerProps={{
          closable: false,
          destroyOnHidden: true,
          onClose: () => setSelectedRow(null),
        }}
        onFinish={async (values: any) => {
          const res: any = await OrganizationApi.updateRole({
            ...values,
            id: selectedRow?.id,
          });
          if (res.code === "200") {
            message.success("编辑成功");
            tableRef.current?.reload();
            setSelectedRow(null);
            return true;
          } else {
            return false;
          }
        }}
      >
        <ProForm.Group>
          <ProFormText
            width="md"
            name="roleName"
            label="角色名称"
            initialValue={selectedRow?.roleName}
          />
          <ProFormText
            width="md"
            name="roleTag"
            label="角色标签"
            initialValue={selectedRow?.roleTag}
          />
        </ProForm.Group>
        <ProForm.Group>
          <ProFormSelect
            name="roleCategory"
            width="md"
            label="角色类别"
            options={roleCategoryList.map((item: any) => ({
              label: item.categoryName,
              value: item.id,
            }))}
            initialValue={selectedRow?.roleCategory}
            rules={[{ required: true, message: "请选择角色类型" }]}
          />
          <ProFormSwitch
            name="status"
            width="md"
            label="状态"
            checkedChildren="启用"
            unCheckedChildren="停用"
            initialValue={selectedRow?.status === "ENABLE" ? true : false}
          />
        </ProForm.Group>
        <ProFormTextArea
          name="roleDescription"
          label="角色描述"
          initialValue={selectedRow?.roleDescription}
        />
      </DrawerForm>
    </div>
  );
};
export default OrganizationRole;
