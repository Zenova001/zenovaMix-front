// 自定义JSON键值对编辑器组件
import { CloseOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Form, Input, Space } from "antd";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";

// 定义暴露给父组件的方法接口
export interface JsonEditorRef {
  syncValueToJsonEditor: (targetValue: Record<string, string>) => void;
}

const JsonEditor = forwardRef<
  JsonEditorRef,
  {
    // setEditorValue: React.Dispatch<React.SetStateAction<Record<string, string>>>;
    setEditorValue: (value: Record<string, string>) => void;
    name: string;
    addButtonText?: string;
  }
>(({ setEditorValue, name, addButtonText }, ref) => {
  const [editorValueState, setEditorValueState] = useState<
    Array<{ key: string; value: string }>
  >([]);

  const syncValueToJsonEditor = useCallback(
    (targetValue: Record<string, string> = {}) => {
      // 先转换为数组，用于对比
      const newPairs = Object.entries(targetValue).map(([key, value]) => ({
        key,
        value: String(value || ""),
      }));

      // 深比较当前数组和新数组，避免无意义的更新
      const isEqual =
        JSON.stringify(editorValueState) === JSON.stringify(newPairs);
      if (!isEqual) {
        setEditorValueState(newPairs);
      }
    },
    [editorValueState]
  );

  // 暴露方法给父组件
  useImperativeHandle(
    ref,
    () => ({
      syncValueToJsonEditor,
    }),
    [editorValueState]
  );

  // 添加新的键值对
  const addJsonItem = () => {
    setEditorValueState([...editorValueState, { key: "", value: "" }]);
  };

  // 删除键值对
  const removeJsonItem = (index: number, key: string) => {
    setEditorValueState(editorValueState.filter((_, i) => i !== index));

    const editorValue: Record<string, string> = {};
    editorValueState.forEach((item, i) => {
      editorValue[item.key] = item.value;
    });
    delete editorValue[key];
    setEditorValue(editorValue);
  };

  // 更新键
  const updateKey = (index: number, key: string) => {
    const newEditorValueState = [...editorValueState];
    newEditorValueState[index].key = key;
    setEditorValueState(newEditorValueState);

    const editorValue: Record<string, string> = {};
    editorValueState.forEach((item, i) => {
      editorValue[item.key] = item.value;
    });
    setEditorValue(editorValue);
  };

  // 更新值
  const updateValue = (index: number, value: string) => {
    const newEditorValueState = [...editorValueState];
    newEditorValueState[index].value = value;
    setEditorValueState(newEditorValueState);

    const editorValue: Record<string, string> = {};
    editorValueState.forEach((item, i) => {
      editorValue[item.key] = item.value;
    });
    setEditorValue(editorValue);
  };

  return (
    <Form.Item name={name} noStyle>
      <div className={"overflow-auto h-[100px]"}>
        {editorValueState.map((item, index) => (
          <Space
            key={index}
            style={{ display: "flex", marginBottom: 8 }}
            align="baseline"
          >
            <Input
              placeholder="键"
              value={item.key}
              onChange={(e) => updateKey(index, e.target.value)}
            />
            <Input
              placeholder="值"
              value={item.value}
              onChange={(e) => updateValue(index, e.target.value)}
            />
            <CloseOutlined onClick={() => removeJsonItem(index, item.key)} />
          </Space>
        ))}
      </div>
      <Button type="dashed" onClick={addJsonItem} block icon={<PlusOutlined />}>
        {addButtonText || "新增"}
      </Button>
    </Form.Item>
  );
});

export default JsonEditor;
