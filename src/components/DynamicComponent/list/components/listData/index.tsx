import { ProTable } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Select } from "antd";
import { useEffect, useState } from "react";
const ListData = ({ component }: any) => {
  const { objectInfo } = useModel("list");
  // 当前过滤的表单视图
  const [filterFormView, setFilterFormView]: any = useState(null);
  useEffect(() => {
    setFilterFormView(
      objectInfo?.coFormViewList?.find(
        (item: any) => item?.id === component?.componentSetting?.defaultFormView
      ) ||
        objectInfo?.coFormViewList?.[0] ||
        {}
    );
  }, [component?.componentSetting?.defaultFormView]);
  // 处理表格列
  const handleColumns = () => {
    return (
      filterFormView?.pcViewComponentList?.map((item: any) => ({
        title: item?.componentLabel || "",
        dataIndex:
          filterFormView?.pcViewComponentMappingFieldInfoList?.find(
            (field: any) => field?.componentId === item?.componentId
          )?.fieldName || "",
        key:
          filterFormView?.pcViewComponentMappingFieldInfoList?.find(
            (field: any) => field?.componentId === item?.componentId
          )?.fieldName || "",
        disable: item.isDisabled,
        width: 200,
        minWidth: 200,
        formItemProps: {
          ...item?.componentSetting,
          label: "",
        },
        search: item?.componentSetting?.search,
      })) || []
    );
  };
  return (
    <ProTable
      tableClassName="app-data-table"
      columns={handleColumns()}
      cardBordered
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
      headerTitle={objectInfo?.objectName || "高级表格"}
      toolBarRender={() => [
        <Select
          key="select"
          style={{ width: 160 }}
          value={filterFormView?.id || ""}
          onChange={(value: any) => {
            setFilterFormView(
              objectInfo?.coFormViewList?.find(
                (item: any) => item?.id === value
              )
            );
          }}
          options={objectInfo?.coFormViewList?.map((item: any) => ({
            label: item?.coFormViewName || "",
            value: item?.id || "",
          }))}
        />,
        ,
      ]}
    />
  );
};
export default ListData;
