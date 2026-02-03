import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import {
  ProForm,
  ProFormSegmented,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";

const DataCardConfig = ({ component }: any) => {
  const { updateListComponentConfig, updateListComponentAuthority } =
    useModel("list");
  return (
    <div className="py-2 px-4">
      <h3 className="font-bold title mb-2">基础配置</h3>
      <ProForm submitter={false} layout="vertical">
        <ProFormText
          name="title"
          label="标题"
          initialValue={component?.componentSetting?.title}
          fieldProps={{
            onChange: (e: any) => {
              updateListComponentConfig(component.componentId, {
                title: e.target.value,
              });
            },
          }}
        />
        <ProFormSegmented
          request={async () => [
            { label: "1/4", value: 6 },
            { label: "1/3", value: 8 },
            { label: "1/2", value: 12 },
            { label: "2/3", value: 16 },
            { label: "3/4", value: 18 },
            { label: "1", value: 24 },
          ]}
          fieldProps={{
            onChange: (value: any) => {
              updateListComponentConfig(component.componentId, {
                span: value,
              });
            },
            block: true,
          }}
          initialValue={component?.componentSetting?.span}
          name="span"
          label="宽度（占比）"
        />
        <ProFormSegmented
          request={async () => [
            { label: "0", value: 0 },
            { label: "1/4", value: 6 },
            { label: "1/3", value: 8 },
            { label: "1/2", value: 12 },
          ]}
          fieldProps={{
            block: true,
            onChange: (value: any) => {
              updateListComponentConfig(component.componentId, {
                offset: value,
              });
            },
          }}
          initialValue={component?.componentSetting?.offset}
          name="offset"
          label="偏移量"
        />
        <ProFormSelect
          name="chartType"
          label="图表类型"
          initialValue={component?.componentSetting?.chartType}
          fieldProps={{
            onChange: (value: any) => {
              updateListComponentConfig(component.componentId, {
                chartType: value,
              });
            },
          }}
          options={[
            { label: "折线图", value: "tiny_line" },
            { label: "面积图", value: "tiny_area" },
            { label: "柱状图", value: "tiny_column" },
            { label: "水球图", value: "liquid" },
            { label: "饼图", value: "pie" },
          ]}
        />
        <ProFormSelect
          name="prefix"
          label="数据前缀"
          initialValue={component?.componentSetting?.prefix}
          fieldProps={{
            onChange: (value: any) => {
              updateListComponentConfig(component.componentId, {
                prefix: value,
              });
            },
          }}
          options={[
            { label: "人民币", value: "¥" },
            { label: "美元", value: "$" },
          ]}
        />
        <ProFormSelect
          name="dataSource"
          label="数据源"
          fieldProps={{
            onChange: (value: any) => {},
          }}
          initialValue={component?.componentSetting?.dataSource}
          options={[
            { label: "数据集", value: "data" },
            { label: "静态数据", value: "staticData" },
          ]}
        />
        <ProFormText
          name="value"
          label="静态数据"
          initialValue={component?.componentSetting?.statisticValue}
          fieldProps={{
            onChange: (e: any) => {
              updateListComponentConfig(component.componentId, {
                statisticValue: e.target.value,
              });
            },
          }}
        />
        <ProFormTextArea
          name="tooltip"
          label="提示"
          initialValue={component?.componentSetting?.tooltip}
          fieldProps={{
            onChange: (e: any) => {
              updateListComponentConfig(component.componentId, {
                tooltip: e.target.value,
              });
            },
          }}
        />
        <ProFormTextArea
          name="description"
          label="描述"
          initialValue={component?.componentSetting?.description}
          fieldProps={{
            onChange: (e: any) => {
              updateListComponentConfig(component.componentId, {
                description: e.target.value,
              });
            },
          }}
        />
        <ProFormTextArea
          name="footer"
          label="卡片底部"
          initialValue={component?.componentSetting?.footer}
          fieldProps={{
            onChange: (e: any) => {
              updateListComponentConfig(component.componentId, {
                footer: e.target.value,
              });
            },
          }}
        />
        <AddressBook
          label="查看权限"
          labelCol={{ span: 24 }}
          defaultValue={component.viewAuthorityArray}
          onConfirm={(val: any) =>
            updateListComponentAuthority({
              ...component,
              viewAuthorityArray: val,
            })
          }
        />
        <AddressBook
          label="编辑权限"
          labelCol={{ span: 24 }}
          defaultValue={component.editAuthorityArray}
          onConfirm={(val: any) =>
            updateListComponentAuthority({
              ...component,
              editAuthorityArray: val,
            })
          }
        />
      </ProForm>
    </div>
  );
};
export default DataCardConfig;
