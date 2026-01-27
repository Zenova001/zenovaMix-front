// 自定义JSON键值对编辑器组件
import {forwardRef, useCallback, useEffect, useImperativeHandle, useState} from "react";
import {CloseOutlined, PlusOutlined} from "@ant-design/icons";
import {Button, Form, Input, Space} from "antd";

// 定义暴露给父组件的方法接口
export interface JsonKeyValueEditorRef {
    syncValueToPairs: (targetValue: Record<string, string>) => void;
}

const JsonKeyValueEditor = forwardRef<JsonKeyValueEditorRef, {
    value?: Record<string, string>;
    name?: string;
    onChange?: (value: Record<string, string>) => void;
    addButtonText?: string;
}>(({
        value,
        name,
        onChange,
        addButtonText
    }, ref) => {
    // 将JSON对象转换为键值对数组
    const [keyValuePairs, setKeyValuePairs] = useState<Array<{ key: string; value: string }>>([]);



    // 优化1：深比较value，避免浅引用变化触发不必要的更新
    const syncValueToPairs = useCallback((targetValue: Record<string, string> = {}) => {
        // 先转换为数组，用于对比
        const newPairs = Object.entries(targetValue).map(([key, value]) => ({
            key,
            value: String(value || '')
        }));

        // 深比较当前数组和新数组，避免无意义的更新
        const isEqual = JSON.stringify(keyValuePairs) === JSON.stringify(newPairs);
        if (!isEqual) {
            setKeyValuePairs(newPairs);
        }
    }, [keyValuePairs]);

    // 暴露方法给父组件
    useImperativeHandle(ref, () => ({
        syncValueToPairs
    }), [syncValueToPairs]);


    // // 初始化 + 监听value变化（仅当value实际内容变化时更新）
    // useEffect(() => {
    //     if (value && typeof value === 'object' && !Array.isArray(value)) {
    //         try {
    //             syncValueToPairs(value);
    //         } catch (error) {
    //             console.error('Failed to parse object:', error);
    //             setKeyValuePairs([]);
    //         }
    //     } else if (value === undefined || Object.keys(value || {}).length === 0) {
    //         // 空值时仅初始化一次，避免重复清空
    //         if (keyValuePairs.length > 0) {
    //             setKeyValuePairs([]);
    //         }
    //     }
    // }, [value, syncValueToPairs]); // 依赖syncValueToPairs而非直接依赖keyValuePairs

    // useEffect(() => {
    //     console.log("value", value);
    // }, []); // 空依赖数组，只在挂载时执行一次


    // 优化2：用useCallback缓存onChange调用，避免函数引用变化触发更新
    const syncPairsToParent = useCallback(() => {
        const obj = keyValuePairs
            .reduce((acc, pair) => {
                if (pair.key) {
                    acc[pair.key] = pair.value;
                }
                return acc;
            }, {} as Record<string, string>);
        // 仅当onChange存在时调用，且避免空对象重复触发
        if (onChange) {
            onChange(obj);
        }
    }, [keyValuePairs, onChange]);

    // 同步到父组件（优化：仅当keyValuePairs实际变化时执行）
    useEffect(() => {
        // 防抖：避免高频更新（可选，视业务需求）
        const timer = setTimeout(() => {
            syncPairsToParent();
        }, 0);
        return () => clearTimeout(timer);
    }, [keyValuePairs, syncPairsToParent]);

    // 添加新的键值对
    const addKeyValuePair = () => {
        setKeyValuePairs([...keyValuePairs, { key: '', value: '' }]);
    };

    // 删除键值对
    const removeKeyValuePair = (index: number) => {
        setKeyValuePairs(keyValuePairs.filter((_, i) => i !== index));
    };

    // 更新键
    const updateKey = (index: number, key: string) => {
        const newPairs = [...keyValuePairs];
        newPairs[index].key = key;
        setKeyValuePairs(newPairs);
    };

    // 更新值
    const updateValue = (index: number, value: string) => {
        const newPairs = [...keyValuePairs];
        newPairs[index].value = value;
        setKeyValuePairs(newPairs);
    };

    return (
        <Form.Item name={name} noStyle>
            <div className={'overflow-auto h-[100px]'}>
                {keyValuePairs.map((pair, index) => (
                    <Space key={index} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                        <Input
                            placeholder="键"
                            value={pair.key}
                            onChange={(e) => updateKey(index, e.target.value)}
                        />
                        <Input
                            placeholder="值"
                            value={pair.value}
                            onChange={(e) => updateValue(index, e.target.value)}
                        />
                        <CloseOutlined onClick={() => removeKeyValuePair(index)} />
                    </Space>
                ))}
            </div>
            <Button type="dashed" onClick={addKeyValuePair} block icon={<PlusOutlined />}>
                {addButtonText || '新增'}
            </Button>
        </Form.Item>
    );

});

export default JsonKeyValueEditor;