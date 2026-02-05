import BaseFieldComponent from "../BaseFieldComponent";

/**
 * 表格容器组件类
 * @description 继承 BaseFieldComponent，提供表格布局容器功能
 * 支持拖拽添加组件到表格单元格中
 */
class CustomTableContainer extends BaseFieldComponent {
  /**
   * 构造函数：初始化表格容器特有配置
   * @param {Object} options - 表格容器配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_tableContainer", // 固定组件类型
      icon: "nova-biaoge", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 表格容器特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {
      // 表格行数
      rows: options?.extendAttributes?.rows || 2,
      // 表格列数
      cols: options?.extendAttributes?.cols || 2,
      // 表格单元格组件列表
      // 格式: { rowIndex_colIndex: [components] }
      cellComponents: options?.extendAttributes?.cellComponents || {},
      // 单元格合并配置
      // 格式: [{ startRow, startCol, rowSpan, colSpan }]
      mergedCells: options?.extendAttributes?.mergedCells || [],
      // 是否显示边框
      showBorder: options?.extendAttributes?.showBorder ?? true,
      // 边框样式
      borderStyle: options?.extendAttributes?.borderStyle || "solid",
      // 边框颜色
      borderColor: options?.extendAttributes?.borderColor || "#e8e8e8",
      // 边框宽度
      borderWidth: options?.extendAttributes?.borderWidth || 1,
      // 表头配置
      headerConfig: options?.extendAttributes?.headerConfig || {
        show: false,
        labels: [],
        bgColor: "#fafafa",
      },
      ...this.extendAttributes, // 继承父类的 extendAttributes 并覆盖
    };
  }
}

export default CustomTableContainer;
