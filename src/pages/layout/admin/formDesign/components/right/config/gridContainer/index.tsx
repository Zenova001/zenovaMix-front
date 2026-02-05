import {
  ProForm,
  ProFormDigit,
  ProFormSegmented,
  ProFormSwitch,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Button, ColorPicker, Divider, InputNumber, Space, Table } from "antd";
import { v4 as uuidv4 } from "uuid";

/**
 * 栅格容器配置面板
 * @description 用于配置栅格容器的列数、间距、对齐方式等
 */
const GridContainerConfig = ({ component }: any) => {
  const { updateComponent } = useModel("form");

  // 获取当前列配置
  const columns = component.extendAttributes?.columns || [
    { id: "col_1", span: 12, offset: 0, components: [] },
    { id: "col_2", span: 12, offset: 0, components: [] },
  ];

  // 更新扩展属性
  const updateExtendAttributes = (key: string, value: any) => {
    updateComponent({
      ...component,
      extendAttributes: {
        ...component.extendAttributes,
        [key]: value,
      },
    });
  };

  // 更新组件设置
  const updateComponentSetting = (key: string, value: any) => {
    updateComponent({
      ...component,
      componentSetting: {
        ...component.componentSetting,
        [key]: value,
      },
    });
  };

  // 添加列
  const addColumn = () => {
    const newColumn = {
      id: `col_${uuidv4()}`,
      span: 12,
      offset: 0,
      components: [],
    };
    updateExtendAttributes("columns", [...columns, newColumn]);
  };

  // 删除列
  const removeColumn = (columnId: string) => {
    if (columns.length > 1) {
      updateExtendAttributes(
        "columns",
        columns.filter((col: any) => col.id !== columnId)
      );
    }
  };

  // 更新列配置
  const updateColumn = (columnId: string, key: string, value: any) => {
    const newColumns = columns.map((col: any) => {
      if (col.id === columnId) {
        return { ...col, [key]: value };
      }
      return col;
    });
    updateExtendAttributes("columns", newColumns);
  };

  // 列配置表格列定义
  const tableColumns = [
    {
      title: "列",
      dataIndex: "id",
      key: "id",
      width: 60,
      render: (_: any, __: any, index: number) => `列 ${index + 1}`,
    },
    {
      title: "宽度 (span)",
      dataIndex: "span",
      key: "span",
      width: 100,
      render: (span: number, record: any) => (
        <InputNumber
          min={1}
          max={24}
          value={span}
          size="small"
          onChange={(value) => updateColumn(record.id, "span", value)}
        />
      ),
    },
    {
      title: "偏移 (offset)",
      dataIndex: "offset",
      key: "offset",
      width: 100,
      render: (offset: number, record: any) => (
        <InputNumber
          min={0}
          max={23}
          value={offset}
          size="small"
          onChange={(value) => updateColumn(record.id, "offset", value)}
        />
      ),
    },
    {
      title: "操作",
      key: "action",
      width: 60,
      render: (_: any, record: any) => (
        <Button
          type="link"
          danger
          size="small"
          disabled={columns.length <= 1}
          onClick={() => removeColumn(record.id)}
        >
          删除
        </Button>
      ),
    },
  ];

  return (
    <div className="py-2 px-4">
      <h3 className="font-bold title mb-2">基础配置</h3>
      <ProForm submitter={false} layout="vertical">
        {/* 宽度配置 */}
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
              updateComponentSetting("span", value);
            },
            block: true,
          }}
          initialValue={component?.componentSetting?.span || 24}
          name="span"
          label="宽度（占比）"
        />

        <Divider>列配置</Divider>

        {/* 列配置表格 */}
        <Table
          dataSource={columns}
          columns={tableColumns}
          rowKey="id"
          size="small"
          pagination={false}
          className="mb-4"
        />

        <Button type="dashed" block onClick={addColumn} className="mb-4">
          + 添加列
        </Button>

        <Divider>间距配置</Divider>

        {/* 水平间距 */}
        <ProFormDigit
          name="gutterH"
          label="水平间距 (px)"
          initialValue={component.extendAttributes?.gutter?.[0] || 16}
          min={0}
          max={48}
          fieldProps={{
            onChange: (value: any) => {
              const currentGutter = component.extendAttributes?.gutter || [16, 16];
              updateExtendAttributes("gutter", [value, currentGutter[1]]);
            },
          }}
        />

        {/* 垂直间距 */}
        <ProFormDigit
          name="gutterV"
          label="垂直间距 (px)"
          initialValue={component.extendAttributes?.gutter?.[1] || 16}
          min={0}
          max={48}
          fieldProps={{
            onChange: (value: any) => {
              const currentGutter = component.extendAttributes?.gutter || [16, 16];
              updateExtendAttributes("gutter", [currentGutter[0], value]);
            },
          }}
        />

        <Divider>对齐方式</Divider>

        {/* 水平对齐 */}
        <ProFormSegmented
          request={async () => [
            { label: "左", value: "start" },
            { label: "中", value: "center" },
            { label: "右", value: "end" },
            { label: "两端", value: "space-between" },
            { label: "均分", value: "space-around" },
          ]}
          fieldProps={{
            onChange: (value: any) => {
              updateExtendAttributes("justify", value);
            },
            block: true,
          }}
          initialValue={component.extendAttributes?.justify || "start"}
          name="justify"
          label="水平对齐"
        />

        {/* 垂直对齐 */}
        <ProFormSegmented
          request={async () => [
            { label: "顶部", value: "top" },
            { label: "居中", value: "middle" },
            { label: "底部", value: "bottom" },
            { label: "拉伸", value: "stretch" },
          ]}
          fieldProps={{
            onChange: (value: any) => {
              updateExtendAttributes("align", value);
            },
            block: true,
          }}
          initialValue={component.extendAttributes?.align || "top"}
          name="align"
          label="垂直对齐"
        />

        {/* 自动换行 */}
        <ProFormSwitch
          name="wrap"
          label="自动换行"
          initialValue={component.extendAttributes?.wrap ?? true}
          fieldProps={{
            onChange: (checked: boolean) => {
              updateExtendAttributes("wrap", checked);
            },
          }}
        />

        <Divider>样式配置</Divider>

        {/* 背景色 */}
        <div className="mb-4">
          <label className="block mb-2">背景色</label>
          <ColorPicker
            value={component.extendAttributes?.bgColor || "transparent"}
            onChange={(color) => {
              updateExtendAttributes("bgColor", color.toHexString());
            }}
          />
        </div>

        {/* 内边距 */}
        <ProFormDigit
          name="padding"
          label="内边距 (px)"
          initialValue={component.extendAttributes?.padding || 0}
          min={0}
          max={48}
          fieldProps={{
            onChange: (value: any) => {
              updateExtendAttributes("padding", value);
            },
          }}
        />

        {/* 响应式配置 */}
        <ProFormSwitch
          name="enableResponsive"
          label="启用响应式"
          initialValue={component.extendAttributes?.enableResponsive ?? false}
          fieldProps={{
            onChange: (checked: boolean) => {
              updateExtendAttributes("enableResponsive", checked);
            },
          }}
        />
      </ProForm>
    </div>
  );
};

export default GridContainerConfig;
