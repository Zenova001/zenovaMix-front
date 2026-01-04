import { useState } from "react";

const fieldModel = () => {
  const [fields, setFields]: any = useState([]); // 字段列表
  const [pcFieldsMapping, setPcFieldsMapping]: any = useState([]); // PC组件字段映射
  const [mobileFieldsMapping, setMobileFieldsMapping]: any = useState([]); // 移动端组件字段映射
  // 添加字段
  const addField = (field: any) => {
    setFields([...fields, field]);
  };
  // 删除字段
  const deleteField = (fieldId: string) => {
    setFields(fields.filter((item: any) => item?.id !== fieldId));
  };
  // 更新字段
  const updateField = (field: any) => {
    setFields(fields.map((item: any) => (item.id === field.id ? field : item)));
  };
  return {
    fields,
    pcFieldsMapping,
    mobileFieldsMapping,
    addField,
    deleteField,
    updateField,
    setPcFieldsMapping,
    setMobileFieldsMapping,
    setFields,
  };
};
export default fieldModel;
