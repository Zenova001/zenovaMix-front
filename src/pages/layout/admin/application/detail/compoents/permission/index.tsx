import { ProCard, ProTable } from "@ant-design/pro-components";
import { Button } from "antd";
import "./index.less";

const Permission = () => {
  return (
    <ProCard>
      <ProTable
        className="permission-table"
        dataSource={[
          {
            permissionName: "表单权限",
            permissionType: "系统内置",
            updateTime: "2023-01-01",
          },
          {
            permissionName: "编辑权限",
            permissionType: "系统内置",
            updateTime: "2023-01-02",
          },
          {
            permissionName: "查看实例数据",
            permissionType: "系统内置",
            updateTime: "2023-01-02",
          },
          {
            permissionName: "查看表单详情",
            permissionType: "系统内置",
            updateTime: "2023-01-02",
          },
          {
            permissionName: "打印",
            permissionType: "系统内置",
            updateTime: "2023-01-02",
          },
          {
            permissionName: "导入",
            permissionType: "系统内置",
            updateTime: "2023-01-02",
          },
          {
            permissionName: "导出",
            permissionType: "系统内置",
            updateTime: "2023-01-02",
          },
          {
            permissionName: "删除",
            permissionType: "系统内置",
            updateTime: "2023-01-02",
          },
          {
            permissionName: "更新",
            permissionType: "系统内置",
            updateTime: "2023-01-02",
          },
        ]}
        columns={[
          {
            title: "序列",
            dataIndex: "index",
            key: "index",
            hideInSearch: true,
            render: (text, record, index) => index + 1,
          },
          {
            title: "权限名称",
            dataIndex: "permissionName",
            key: "permissionName",
          },
          {
            title: "权限类型",
            dataIndex: "permissionType",
            key: "permissionType",
          },
          {
            title: "更新时间",
            dataIndex: "updateTime",
            key: "updateTime",
          },
          {
            title: "操作",
            dataIndex: "operation",
            key: "operation",
            hideInSearch: true,
            render: (text, record) => (
              <div className="flex items-center gap-2">
                <Button type="link">权限设置</Button>
              </div>
            ),
          },
        ]}
        scroll={{ y: "calc(100vh - 450px)" }}
      />
    </ProCard>
  );
};
export default Permission;
