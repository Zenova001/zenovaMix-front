import OrganizationApi from "@/api/methods/organization";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import {
  ModalForm,
  ProForm,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
  ProTable,
} from "@ant-design/pro-components";
import { Button, message, Space, Tag } from "antd";
import { useRef, useState } from "react";

const OrganizationCategory = () => {
  const tableRef = useRef<any>(null);
  // 选中的行数据
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const columns: any = [
    {
      title: "类别名称",
      dataIndex: "categoryName",
      key: "categoryName",
    },
    {
      title: "类别划分",
      dataIndex: "hrupType",
      key: "hrupType",
      render: (text: string) => {
        return text === "role" ? (
          <Tag color="magenta">角色</Tag>
        ) : (
          <Tag color="green">权限</Tag>
        );
      },
    },
    {
      title: "优先级别",
      dataIndex: "categorySort",
      key: "categorySort",
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      render: (text: string, record: any) => {
        return (
          <Space>
            <Button type="link" onClick={() => setSelectedRow(record)}>
              <EditOutlined />
              编辑
            </Button>
            <Button type="link" danger>
              <DeleteOutlined />
              删除
            </Button>
          </Space>
        );
      },
    },
  ];
  return (
    <div className="overflow-hidden">
      <ProTable
        columns={columns}
        actionRef={tableRef}
        toolbar={{
          title: "类别管理",
          actions: [
            <ModalForm
              title="新增类别"
              trigger={
                <Button type="primary">
                  <PlusOutlined />
                  类别
                </Button>
              }
              modalProps={{
                closable: false,
                destroyOnHidden: true,
              }}
              onFinish={async (values: any) => {
                const res: any = await OrganizationApi.addCategory(values);
                if (res.code === "200") {
                  message.success("新增成功");
                  tableRef.current?.reload();
                  return true;
                } else {
                  return false;
                }
              }}
            >
              <ProForm.Group>
                <ProFormText width="md" name="categoryName" label="类别名称" />
                <ProFormSelect
                  width="md"
                  name="hrupType"
                  label="类别划分"
                  options={[
                    {
                      label: "角色",
                      value: "role",
                    },
                    {
                      label: "权限",
                      value: "permission",
                    },
                  ]}
                />
              </ProForm.Group>
              <ProFormDigit width="md" name="categorySort" label="类型排序" />
            </ModalForm>,
          ],
        }}
        request={async (params) => {
          const res: any = await OrganizationApi.getCategoryPageList({
            pageSize: params.pageSize,
            current: params.current,
            filterConditionList: [],
          });
          if (res.code === "200") {
            return {
              data: res.data?.list || [],
              total: res.data?.total || 0,
              success: true,
            };
          } else {
            return {
              data: [],
              total: 0,
              success: false,
            };
          }
        }}
        onRow={(record: any) => ({
          onDoubleClick: () => setSelectedRow(record),
        })}
      />
      {/* 编辑组织分类 */}
      <ModalForm
        title="编辑类别"
        trigger={null}
        open={selectedRow !== null}
        modalProps={{
          closable: false,
          destroyOnHidden: true,
          onCancel: () => setSelectedRow(null),
        }}
        onFinish={async (values: any) => {
          const res: any = await OrganizationApi.updateCategory({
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
            name="categoryName"
            label="类别名称"
            initialValue={selectedRow?.categoryName}
          />
          <ProFormSelect
            width="md"
            name="hrupType"
            label="类别划分"
            initialValue={selectedRow?.hrupType}
            options={[
              {
                label: "角色",
                value: "role",
              },
              {
                label: "权限",
                value: "permission",
              },
            ]}
          />
        </ProForm.Group>
        <ProFormDigit
          width="md"
          name="categorySort"
          label="类型排序"
          initialValue={selectedRow?.categorySort}
        />
      </ModalForm>
    </div>
  );
};
export default OrganizationCategory;
