import objectApi from "@/api/methods/object";
import Empty from "@/components/Empty";
import defaultField from "@/const/field";
import { ProTable } from "@ant-design/pro-components";
import { useEffect, useState } from "react";

const RelationObject = (props: any) => {
  const { componentInfo } = props;
  const [objectInfo, setObjectInfo] = useState<any>(null);
  // 获取对象详细信息
  const getObjectInfo = async () => {
    const res: any = await objectApi.getObjectById({
      coId: componentInfo?.componentSetting?.relationObject || "",
      body: ["CoFormView", "CustomTable"],
    });
    if (res.code === "200") {
      setObjectInfo(res?.data || {});
    }
  };
  useEffect(() => {
    getObjectInfo();
  }, [componentInfo?.componentSetting?.relationObject]);
  return (
    <div className="p-2 border border-dashed border-gray-300">
      {componentInfo?.componentSetting?.relationObject ? (
        <ProTable
          search={false}
          columns={
            objectInfo?.customTable.ctFieldList
              .filter((item: any) => !defaultField.includes(item.fieldName))
              ?.map((item: any) => ({
                title: item.fieldShowName,
                dataIndex: item.fieldName,
                key: item.fieldName,
              })) || []
          }
        />
      ) : (
        <Empty description="暂无关联对象" />
      )}
    </div>
  );
};

export default RelationObject;
