import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import MyIcon from "@/components/MyIcon";
import {
  PageContainer,
  ProForm,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormUploadDragger,
  ProTable,
} from "@ant-design/pro-components";
import { Button, Drawer, Space } from "antd";
import { useRef, useState } from "react";
import "./index.less";
const ApplicationManage = () => {
  const eventDesignRef = useRef<any>(null);
  const [mode, setMode] = useState<any>("java");
  const columns = [
    {
      title: "应用名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "应用类型",
      dataIndex: "type",
      key: "type",
    },
    {
      title: "应用场景",
      dataIndex: "scene",
      key: "scene",
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      search: false,
      render: (text: any, record: any) => (
        <Space>
          <Button>编辑</Button>
          <Button>删除</Button>
        </Space>
      ),
    },
  ];
  const [open, setOpen] = useState(false);
  return (
    <>
      <PageContainer>
        <ProTable
          columns={columns}
          toolbar={{
            title: "应用管理",
            actions: [
              <Button type="primary" onClick={() => setOpen(true)} key="add">
                <MyIcon iconName="nova-plus" /> 新增
              </Button>,
            ],
          }}
        />
        {/* 新增编辑弹窗 */}
        <Drawer
          title="新增应用"
          width={"50%"}
          destroyOnHidden
          onClose={() => setOpen(false)}
          open={open}
          extra={[
            <div
              onClick={() => setOpen(false)}
              className="cursor-pointer"
              key="cancel"
            >
              <MyIcon iconName="nova-guanbi" />
            </div>,
          ]}
          closable={false}
        >
          <ProForm>
            <ProForm.Group>
              <ProFormText
                name="name"
                label="应用名称"
                width="md"
                tooltip="应用名称，用于标识应用，不可重复"
                placeholder="请输入名称"
                rules={[{ required: true }]}
              />
              <ProFormSelect
                name="type"
                label="应用类型"
                width="md"
                rules={[{ required: true }]}
                options={[
                  {
                    label: "系统应用",
                    value: "system",
                  },
                  {
                    label: "业务应用",
                    value: "business",
                  },
                ]}
              />
            </ProForm.Group>
            <ProFormTextArea
              name="description"
              label="应用描述"
              placeholder="请输入应用描述"
            />
            <AddressBook
              name="permission"
              label="应用查看权限"
              width="md"
              placeholder="请选择可查看应用人员"
            />
            <ProFormUploadDragger
              label="应用图标"
              name="icon"
              action="upload.do"
            />
          </ProForm>
        </Drawer>
      </PageContainer>
    </>
  );
};
export default ApplicationManage;
