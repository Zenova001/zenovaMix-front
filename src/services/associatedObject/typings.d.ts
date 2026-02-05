/**
 * 关联对象模块类型定义
 * @description 定义关联对象组件相关的 TypeScript 接口
 */

declare namespace AssociatedObject {
  /**
   * 锚定字段配置
   */
  interface AnchorField {
    /** 锚定字段ID */
    fieldId: string;
    /** 锚定字段名称 */
    fieldName: string;
    /** 字段所属对象表名 */
    tableName: string;
  }

  /**
   * 关联对象配置
   */
  interface AssociatedObjectConfig {
    /** 配置唯一ID */
    id: string;
    /** 关联对象ID */
    associatedCoId: number | string;
    /** 关联对象表单视图ID */
    associatedCoFormViewId: number | string;
    /** 关联对象表名 */
    associatedObjectTable: string;
    /** 关联对象名称 */
    associatedObjectName: string;
    /**
     * 第一处锚定字段
     * 用于新增/编辑写入主对象相关ID信息
     * 格式：主对象ID_主对象表单视图ID_关联对象组件ID
     */
    primaryAnchorField: AnchorField;
    /**
     * 第二处锚定字段
     * 用于主表写入关联对象的识别信息
     * 格式：主表实例ID_明细行号
     */
    secondaryAnchorField: AnchorField;
    /** 显示列配置 */
    displayColumns: string[];
    /** Tab 标签名称 */
    tabLabel: string;
  }

  /**
   * 关联对象联动信息
   * 后端表单实例中存储的关联对象联动信息数组单项格式
   */
  interface AssociatedObjectLinkInfo {
    /** 关联对象组件ID */
    componentId: string;
    /** 关联对象ID */
    associatedCoId: number;
    /** 关联对象表单视图ID */
    associatedCoFormViewId: number;
    /** 关联对象表名 */
    associatedObjectTable: string;
    /** 关联对象实例ID列表 */
    associatedCbiList: number[];
  }

  /**
   * 获取关联对象实例列表请求参数
   */
  interface GetAssociatedCbiListParams {
    /** 关联对象表名 */
    associatedObjectTable: string;
    /** 第一处锚定的字段名 */
    associatedObjectCbiTagField: string;
    /**
     * 关联对象标识
     * 格式：主对象ID_主对象表单视图ID_关联对象组件ID
     */
    associatedObjectCbiTag: string;
  }

  /**
   * 关联对象实例数据
   */
  interface AssociatedCbiItem {
    /** 实例ID */
    id: number;
    /** 实例数据 */
    [key: string]: any;
  }

  /**
   * 关联对象组件扩展属性
   */
  interface AssociatedObjectExtendAttributes {
    /** 关联对象配置列表 */
    associatedObjects: AssociatedObjectConfig[];
    /** 主对象ID */
    mainObjectId: string;
    /** 主对象表单视图ID */
    mainFormViewId: string;
    /** 当前激活的 Tab Key */
    activeTabKey: string;
    /** Tab 位置: top, bottom, left, right */
    tabPosition: "top" | "bottom" | "left" | "right";
    /** Tab 类型: line, card */
    tabType: "line" | "card";
    /** 是否显示新增按钮 */
    showAddButton: boolean;
    /** 是否显示删除按钮 */
    showDeleteButton: boolean;
    /** 是否显示编辑按钮 */
    showEditButton: boolean;
    /** 表格分页配置 */
    pagination: {
      pageSize: number;
      showSizeChanger: boolean;
      showQuickJumper: boolean;
    };
  }
}
