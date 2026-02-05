import BaseFieldComponent from "../BaseFieldComponent";

/**
 * 栅格容器组件类
 * @description 继承 BaseFieldComponent，提供栅格布局容器功能
 * 基于 Ant Design 的 24 栅格系统，支持灵活的响应式布局
 */
class CustomGridContainer extends BaseFieldComponent {
  /**
   * 构造函数：初始化栅格容器特有配置
   * @param {Object} options - 栅格容器配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_gridContainer", // 固定组件类型
      icon: "nova-zhage", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 栅格容器特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {
      // 栅格列配置
      // 格式: [{ span: 12, offset: 0, components: [] }, ...]
      columns: options?.extendAttributes?.columns || [
        { id: "col_1", span: 12, offset: 0, components: [] },
        { id: "col_2", span: 12, offset: 0, components: [] },
      ],
      // 栅格间距 [水平间距, 垂直间距]
      gutter: options?.extendAttributes?.gutter || [16, 16],
      // 水平排列方式: start, center, end, space-around, space-between, space-evenly
      justify: options?.extendAttributes?.justify || "start",
      // 垂直对齐方式: top, middle, bottom, stretch
      align: options?.extendAttributes?.align || "top",
      // 是否自动换行
      wrap: options?.extendAttributes?.wrap ?? true,
      // 响应式配置
      responsive: options?.extendAttributes?.responsive || {
        xs: { span: 24 }, // <576px
        sm: { span: 12 }, // ≥576px
        md: { span: 12 }, // ≥768px
        lg: { span: 12 }, // ≥992px
        xl: { span: 12 }, // ≥1200px
        xxl: { span: 12 }, // ≥1600px
      },
      // 是否启用响应式
      enableResponsive: options?.extendAttributes?.enableResponsive ?? false,
      // 背景色
      bgColor: options?.extendAttributes?.bgColor || "transparent",
      // 内边距
      padding: options?.extendAttributes?.padding || 0,
      ...this.extendAttributes, // 继承父类的 extendAttributes 并覆盖
    };
  }
}

export default CustomGridContainer;
