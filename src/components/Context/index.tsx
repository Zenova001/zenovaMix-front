import { ModalForm } from "@ant-design/pro-components";
import { Button, Select } from "antd";
import { useState } from "react";
import CustomEmpty from "../Empty";

const SourceContext = () => {
  const [sourceType, setSourceType] = useState("customObject");
  const [sourceList, setSourceList] = useState([]);
  const [selectedSource, setSelectedSource] = useState("");
  return (
    <div className="source-context p-2">
      <ModalForm
        trigger={<Button type="primary">选择数据源</Button>}
        title="选择数据源"
        modalProps={{
          closable: false,
        }}
      >
        {/* 筛选数据源 */}
        <div className="flex items-center justify-end">
          <Select
            options={[
              { label: "自定义对象", value: "customObject" },
              { label: "自定义对象实例", value: "customObjectInstance" },
              { label: "审批流程模板", value: "approvalProcessTemplate" },
              { label: "审批流程实例", value: "approvalProcessInstance" },
            ]}
            placeholder="请选择消息来源类型"
            defaultValue={sourceType}
            onChange={setSourceType}
          />
        </div>
        {/* 数据源列表 */}
        <div>
          {sourceType !== "customObjectInstance" ? (
            <>
              {sourceList.length ? (
                <div>123</div>
              ) : (
                <CustomEmpty description="暂无数据源" image="contentEmpty" />
              )}
            </>
          ) : (
            <>
              {/* 自定义对象列表 */}
              <div></div>
              {sourceList.length ? (
                <div>123</div>
              ) : (
                <CustomEmpty description="暂无数据源" image="contentEmpty" />
              )}
            </>
          )}
        </div>
        {/* 已选择数据源 */}
        <div>
          {/* <CustomEmpty description="暂无已选择的数据源" image="contentEmpty" /> */}
          <p>
            已选择的数据源：
            {selectedSource ? selectedSource.length : 0}
          </p>
        </div>
      </ModalForm>
    </div>
  );
};
export default SourceContext;
