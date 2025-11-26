import DataConfig from "@/components/DataConfig";
import MyIcon from "@/components/MyIcon";
import {
  PageContainer,
  ProForm,
  ProFormText,
  ProTable,
} from "@ant-design/pro-components";
import { Button, Drawer, Space } from "antd";
import { useState } from "react";
import "./index.less";
const DataSet = () => {
  const columns = [
    {
      title: "数据集名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "数据集类型",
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
            title: "数据集管理",
            actions: [
              <Button type="primary" onClick={() => setOpen(true)} key="add">
                <MyIcon iconName="nova-plus" /> 新增
              </Button>,
            ],
          }}
        />
        {/* 新增编辑弹窗 */}
        <Drawer
          title="数据集详情"
          width="50%"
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
          <ProForm
            labelAlign="left"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 24 }}
          >
            <ProFormText
              label="数据集名称"
              name="name"
              labelCol={{ span: 8 }}
              wrapperCol={{ span: 12 }}
            />
            <ProFormText
              label="数据集类型"
              name="type"
              wrapperCol={{ span: 12 }}
            />
            <ProFormText
              label="应用场景"
              name="scene"
              wrapperCol={{ span: 12 }}
            />
            <DataConfig />
          </ProForm>
        </Drawer>
      </PageContainer>
    </>
  );
};
export default DataSet;
