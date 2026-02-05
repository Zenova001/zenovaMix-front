import {
  ProForm,
  ProFormDigit,
  ProFormSegmented,
  ProFormSwitch,
  ProFormText,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Button, ColorPicker, Divider, Space, Table } from "antd";
import { useState } from "react";

/**
 * 表格容器配置面板
 * @description 用于配置表格容器的行数、列数、边框样式、合并单元格等
 */
const TableContainerConfig = ({ component }: any) => {
  const { updateComponent } = useModel("form");
  const [mergeModalVisible, setMergeModalVisible] = useState(false);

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

  // 添加行
  const addRow = () => {
    const currentRows = component.extendAttributes?.rows || 2;
    updateExtendAttributes("rows", currentRows + 1);
  };

  // 删除行
  const removeRow = () => {
    const currentRows = component.extendAttributes?.rows || 2;
    if (currentRows > 1) {
      updateExtendAttributes("rows", currentRows - 1);
    }
  };

  // 添加列
  const addColumn = () => {
    const currentCols = component.extendAttributes?.cols || 2;
    updateExtendAttributes("cols", currentCols + 1);
  };

  // 删除列
  const removeColumn = () => {
    const currentCols = component.extendAttributes?.cols || 2;
    if (currentCols > 1) {
      updateExtendAttributes("cols", currentCols - 1);
    }
  };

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

        <Divider>表格结构</Divider>

        {/* 行数配置 */}
        <div className="flex items-center justify-between mb-4">
          <span>行数</span>
          <Space>
            <Button size="small" onClick={removeRow}>-</Button>
            <span className="px-2">{component.extendAttributes?.rows || 2}</span>
            <Button size="small" onClick={addRow}>+</Button>
          </Space>
        </div>

        {/* 列数配置 */}
        <div className="flex items-center justify-between mb-4">
          <span>列数</span>
          <Space>
            <Button size="small" onClick={removeColumn}>-</Button>
            <span className="px-2">{component.extendAttributes?.cols || 2}</span>
            <Button size="small" onClick={addColumn}>+</Button>
          </Space>
        </div>

        <Divider>边框样式</Divider>

        {/* 显示边框 */}
        <ProFormSwitch
          name="showBorder"
          label="显示边框"
          initialValue={component.extendAttributes?.showBorder ?? true}
          fieldProps={{
            onChange: (checked: boolean) => {
              updateExtendAttributes("showBorder", checked);
            },
          }}
        />

        {/* 边框样式 */}
        <ProFormSegmented
          request={async () => [
            { label: "实线", value: "solid" },
            { label: "虚线", value: "dashed" },
            { label: "点线", value: "dotted" },
          ]}
          fieldProps={{
            onChange: (value: any) => {
              updateExtendAttributes("borderStyle", value);
            },
            block: true,
          }}
          initialValue={component.extendAttributes?.borderStyle || "solid"}
          name="borderStyle"
          label="边框样式"
        />

        {/* 边框宽度 */}
        <ProFormDigit
          name="borderWidth"
          label="边框宽度 (px)"
          initialValue={component.extendAttributes?.borderWidth || 1}
          min={1}
          max={5}
          fieldProps={{
            onChange: (value: any) => {
              updateExtendAttributes("borderWidth", value);
            },
          }}
        />

        {/* 边框颜色 */}
        <div className="mb-4">
          <label className="block mb-2">边框颜色</label>
          <ColorPicker
            value={component.extendAttributes?.borderColor || "#e8e8e8"}
            onChange={(color) => {
              updateExtendAttributes("borderColor", color.toHexString());
            }}
          />
        </div>

        <Divider>表头配置</Divider>

        {/* 显示表头 */}
        <ProFormSwitch
          name="showHeader"
          label="显示表头"
          initialValue={component.extendAttributes?.headerConfig?.show ?? false}
          fieldProps={{
            onChange: (checked: boolean) => {
              updateExtendAttributes("headerConfig", {
                ...component.extendAttributes?.headerConfig,
                show: checked,
              });
            },
          }}
        />

        {/* 表头背景色 */}
        {component.extendAttributes?.headerConfig?.show && (
          <div className="mb-4">
            <label className="block mb-2">表头背景色</label>
            <ColorPicker
              value={component.extendAttributes?.headerConfig?.bgColor || "#fafafa"}
              onChange={(color) => {
                updateExtendAttributes("headerConfig", {
                  ...component.extendAttributes?.headerConfig,
                  bgColor: color.toHexString(),
                });
              }}
            />
          </div>
        )}

        {/* 表头标签 */}
        {component.extendAttributes?.headerConfig?.show && (
          <ProFormText
            name="headerLabels"
            label="表头标签（逗号分隔）"
            placeholder="如：姓名,年龄,性别"
            initialValue={component.extendAttributes?.headerConfig?.labels?.join(",") || ""}
            fieldProps={{
              onChange: (e: any) => {
                const labels = e.target.value.split(",").map((s: string) => s.trim());
                updateExtendAttributes("headerConfig", {
                  ...component.extendAttributes?.headerConfig,
                  labels,
                });
              },
            }}
          />
        )}
      </ProForm>
    </div>
  );
};

export default TableContainerConfig;
