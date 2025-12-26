import { applicationApi } from "@/api/methods/application";
import { ProTable } from "@ant-design/pro-components";
import { useLocation, useModel } from "@umijs/max";
import { Button } from "antd";
import { useCallback, useRef, useState } from "react";
type GithubIssueItem = {
  url: string;
  id: number;
  number: number;
  title: string;
  labels: {
    name: string;
    color: string;
  }[];
  state: string;
  comments: number;
  created_at: string;
  updated_at: string;
  closed_at?: string;
};
const DataTable = () => {
  const { search } = useLocation();
  const appId = new URLSearchParams(search).get("appId");
  const { selectedObject } = useModel("object");
  const [total, setTotal] = useState(0);
  const actionRef = useRef<any>(null);
  const getFormDataList = async (sendData: any) => {
    // 点击目录树节点，获取表单数据
    const res: any = await applicationApi.getFormData(sendData);
    setTotal(res?.total || 0);
    return res;
  };
  // 处理表格列
  const handleColumns = useCallback((formFields: any) => {
    return (
      formFields?.map((item: any) => ({
        title: item.fieldShowName,
        dataIndex: item.fieldName,
        key: item.id,
        disable: item.isDisabled,
        width: 200,
        minWidth: 200,
        render: (_: any, record: any) => {
          return (
            <div className="w-full h-full justify-between items-center flex">
              {record[item.fieldName]}
            </div>
          );
        },
      })) || []
    );
  }, []);
  return (
    <ProTable<GithubIssueItem>
      tableClassName="app-data-table"
      columns={handleColumns(selectedObject?.customFormFieldList)}
      actionRef={actionRef}
      cardBordered
      request={async (params: any, sort, filter) => {
        // 处理默认过滤条件：如果 filter 为空，则使用初始值
        const finalFilter = [
          {
            condition: "=",
            field: "1",
            logicalConnectionWord: "AND",
            value: "1",
          },
        ];
        const msg: any = await getFormDataList({
          page: params?.current,
          size: params?.pageSize,
          tableName: selectedObject?.formFieldDataTable,
          filterConditionList: finalFilter,
        });
        return {
          data: msg?.list || [],
          success: true,
          total: msg?.total || 0,
        };
      }}
      scroll={{ x: 200 * 5, y: `calc(100vh - 400px)` }}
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
      form={{
        // 由于配置了 transform，提交的参数与定义的不同这里需要转化一下
        syncToUrl: (values, type) => {
          if (type === "get") {
            return {
              ...values,
              created_at: [values.startTime, values.endTime],
            };
          }
          return values;
        },
      }}
      dateFormatter="string"
      headerTitle={selectedObject?.objectName || "高级表格"}
      toolBarRender={() => [
        <Button key="button" type="primary">
          新建
        </Button>,
      ]}
    />
  );
};
export default DataTable;
