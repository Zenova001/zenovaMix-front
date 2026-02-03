import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import {
  ProForm,
  ProFormSegmented,
  ProFormSelect,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";

const ListConfig = ({ component }: any) => {
  const {
    objectInfo,
    updateListComponentConfig,
    updateListComponentAuthority,
  } = useModel("list");
  return (
    <div className="py-2 px-4">
      <h3 className="font-bold title mb-2">基础配置</h3>
      <ProForm submitter={false} layout="vertical">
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
          name="defaultFormView"
          label="默认表单视图"
          initialValue={component?.componentSetting?.defaultFormView}
          fieldProps={{
            onChange: (value: any) => {
              updateListComponentConfig(component.componentId, {
                defaultFormView: value,
              });
            },
          }}
          options={objectInfo?.coFormViewList?.map((item: any) => ({
            label: item?.coFormViewName,
            value: item?.id,
          }))}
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
export default ListConfig;
