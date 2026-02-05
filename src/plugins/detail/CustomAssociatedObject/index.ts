import BaseListComponent from "../BaseDetailComponent";

/**
 * 关联对象组件配置接口
 */
interface AssociatedObjectAnchor {
  /** 锚定字段ID */
  fieldId: string;
  /** 锚定字段名称 */
  fieldName: string;
  /** 字段所属对象表名 */
  tableName: string;
}

interface AssociatedObjectConfig {
  /** 关联对象ID */
  associatedCoId: number | string;
  /** 关联对象表单视图ID */
  associatedCoFormViewId: number | string;
  /** 关联对象表名 */
  associatedObjectTable: string;
  /** 关联对象名称 */
  associatedObjectName: string;
  /** 第一处锚定字段 - 用于写入主对象相关ID信息 */
  primaryAnchorField: AssociatedObjectAnchor;
  /** 第二处锚定字段 - 用于写入关联对象识别信息 */
  secondaryAnchorField: AssociatedObjectAnchor;
  /** 显示列配置 */
  displayColumns: string[];
  /** Tab 标签名称 */
  tabLabel: string;
}

/**
 * 关联对象组件类
 * @description 继承 BaseListComponent，提供关联对象展示功能
 * UI 效果类似 Tab 页签，每个页签里面都是数据表格
 */
class CustomAssociatedObject extends BaseListComponent {
  /**
   * 构造函数：初始化关联对象组件特有配置
   * @param {Object} options - 关联对象配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_associatedObject", // 固定组件类型
      icon: "nova-guanlianduixiang", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 关联对象组件特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {
      /**
       * 关联对象配置列表
       * 每个配置对应一个 Tab 页签
       */
      associatedObjects: options?.extendAttributes?.associatedObjects || [],
      
      /**
       * 主对象ID
       * 用于构建关联标识
       */
      mainObjectId: options?.extendAttributes?.mainObjectId || "",
      
      /**
       * 主对象表单视图ID
       * 用于构建关联标识
       */
      mainFormViewId: options?.extendAttributes?.mainFormViewId || "",
      
      /**
       * 当前激活的 Tab Key
       */
      activeTabKey: options?.extendAttributes?.activeTabKey || "",
      
      /**
       * Tab 位置: top, bottom, left, right
       */
      tabPosition: options?.extendAttributes?.tabPosition || "top",
      
      /**
       * Tab 类型: line, card, editable-card
       */
      tabType: options?.extendAttributes?.tabType || "line",
      
      /**
       * 是否显示新增按钮
       */
      showAddButton: options?.extendAttributes?.showAddButton ?? true,
      
      /**
       * 是否显示删除按钮
       */
      showDeleteButton: options?.extendAttributes?.showDeleteButton ?? true,
      
      /**
       * 是否显示编辑按钮
       */
      showEditButton: options?.extendAttributes?.showEditButton ?? true,
      
      /**
       * 表格分页配置
       */
      pagination: options?.extendAttributes?.pagination || {
        pageSize: 10,
        showSizeChanger: true,
        showQuickJumper: true,
      },
      
      ...this.extendAttributes, // 继承父类的 extendAttributes 并覆盖
    };
  }
}

export default CustomAssociatedObject;
