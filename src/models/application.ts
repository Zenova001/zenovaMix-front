import { useState } from "react";

export default function applicationModel() {
  // 选中的表单对象
  const [selectedObject, setSelectedObject]: any = useState(null);
  // 新增/编辑选中的表单视图
  const [selectedFormView, setSelectedFormView]: any = useState("");
  // 详情弹窗
  const [detailItem, setDetailItem] = useState<any>(null);
  // 详情/新增
  const [actionType, setActionType]: any = useState<"detail" | "add" | "">("");
  return {
    selectedObject,
    setSelectedObject,
    selectedFormView,
    setSelectedFormView,
    detailItem,
    setDetailItem,
    actionType,
    setActionType,
  };
}
