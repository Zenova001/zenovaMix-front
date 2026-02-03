import type { Node } from "@xyflow/react";
import { JSONPath } from "jsonpath-plus";
// 生成随机字符串
const generateCbiStr = (length = 8) => {
  if (!Number.isInteger(length) || length <= 0) {
    throw new Error("随机部分长度必须是正整数");
  }

  const letters = "abcdefghijklmnopqrstuvwxyz";
  const lettersLength = letters.length;
  let randomStr = "";

  // 生成安全的随机数数组
  const array = new Uint32Array(length);
  window.crypto.getRandomValues(array);

  // 从随机数数组中映射到字母池
  for (let i = 0; i < length; i++) {
    // 将随机数取模，限制在字母池长度范围内
    const randomIndex = array[i] % lettersLength;
    randomStr += letters[randomIndex];
  }

  return `cbi_${randomStr}`;
};
export default generateCbiStr;

export type CollisionAlgorithmOptions = {
  maxIterations: number;
  overlapThreshold: number;
  margin: number;
};

export type CollisionAlgorithm = (
  nodes: Node[],
  options: CollisionAlgorithmOptions
) => Node[];

type Box = {
  x: number;
  y: number;
  width: number;
  height: number;
  moved: boolean;
  node: Node;
};

function getBoxesFromNodes(nodes: Node[], margin: number = 0): Box[] {
  const boxes: Box[] = new Array(nodes.length);

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    boxes[i] = {
      x: node.position.x - margin,
      y: node.position.y - margin,
      width: (node.width ?? node.measured?.width ?? 0) + margin * 2,
      height: (node.height ?? node.measured?.height ?? 0) + margin * 2,
      node,
      moved: false,
    };
  }

  return boxes;
}

export const resolveCollisions: CollisionAlgorithm = (
  nodes,
  { maxIterations = 50, overlapThreshold = 0.5, margin = 0 }
) => {
  const boxes = getBoxesFromNodes(nodes, margin);

  let numIterations = 0;

  for (let iter = 0; iter <= maxIterations; iter++) {
    let moved = false;

    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const A = boxes[i];
        const B = boxes[j];

        // Calculate center positions
        const centerAX = A.x + A.width * 0.5;
        const centerAY = A.y + A.height * 0.5;
        const centerBX = B.x + B.width * 0.5;
        const centerBY = B.y + B.height * 0.5;

        // Calculate distance between centers
        const dx = centerAX - centerBX;
        const dy = centerAY - centerBY;

        // Calculate overlap along each axis
        const px = (A.width + B.width) * 0.5 - Math.abs(dx);
        const py = (A.height + B.height) * 0.5 - Math.abs(dy);

        // Check if there's significant overlap
        if (px > overlapThreshold && py > overlapThreshold) {
          A.moved = B.moved = moved = true;
          // Resolve along the smallest overlap axis
          if (px < py) {
            // Move along x-axis
            const sx = dx > 0 ? 1 : -1;
            const moveAmount = (px / 2) * sx;
            A.x += moveAmount;
            B.x -= moveAmount;
          } else {
            // Move along y-axis
            const sy = dy > 0 ? 1 : -1;
            const moveAmount = (py / 2) * sy;
            A.y += moveAmount;
            B.y -= moveAmount;
          }
        }
      }
    }
    numIterations++;

    // Early exit if no overlaps were found
    if (!moved) {
      break;
    }
  }

  const newNodes = boxes.map((box) => {
    if (box.moved) {
      return {
        ...box.node,
        position: {
          x: box.x + margin,
          y: box.y + margin,
        },
      };
    }
    return box.node;
  });

  return newNodes;
};

/**
 * 过滤对象，只保留数组中存在的key，剔除其他key
 * @param {Object} originObj - 原始需要过滤的对象
 * @param {Array} validKeys - 合法的key数组（只保留这些key）
 * @returns {Object} 过滤后的新对象
 */
export const filterObjKeepValidKeys = (
  originObj: Record<string, any>,
  validKeys: string[]
) => {
  const newObj: Record<string, any> = {};
  // 遍历合法key数组
  validKeys.forEach((validKey: string) => {
    if (originObj.hasOwnProperty(validKey)) {
      newObj[validKey] = originObj[validKey];
    }
  });
  return newObj;
};

/**
 * 混合key表单赋值：字段名/componentId → 组件数组componentValue
 * @param {Array} componentArr 组件配置数组
 * @param {Array} fieldMapArr  字段映射数组
 * @param {Object} formObj     表单提交对象(混合key:字段名/componentId)
 * @returns {Array} 赋值后的全新组件数组
 */
export const setComponentValueMixKey = (
  componentArr: any[],
  fieldMapArr: any[],
  formObj: Record<string, any>
) => {
  // 1. 预转字段映射表：{ 字段名: componentId } ，保留原性能优化逻辑
  const fieldToId = fieldMapArr.reduce((map, item) => {
    map[item.fieldName] = item.componentId;
    return map;
  }, {} as Record<string, string>); // 明确类型，避免 any 隐患

  // 2. 深拷贝原始组件数组，避免修改原数据（关键：JSONPath 可能直接操作对象，先深拷贝隔离原数据）
  const componentArrCopy = JSON.parse(JSON.stringify(componentArr));

  // 3. 定义 JSONPath 表达式，递归查找所有层级的 componentId 字段
  // 表达式说明：$..componentId → 匹配根节点($)下所有层级(..)的 componentId 属性
  const jsonPathExpr = "$..componentId";

  // 4. 使用 JSONPath 递归查找所有组件对象（包含所有嵌套层级）
  // 第二个参数 { resultType: 'parent' }：返回匹配到 componentId 的父对象（即完整组件对象），而非仅 componentId 的值
  const allComponents = JSONPath({
    path: jsonPathExpr,
    json: componentArrCopy,
    resultType: "parent",
  });

  // 5. 遍历所有找到的组件对象，执行原有的优先级赋值逻辑
  allComponents.forEach((component: any) => {
    if (!component) return; // 边界判断，避免无效对象
    const currentId = component.componentId;
    let targetValue = component.componentValue;

    // 优先级1：表单里直接有【componentId】作为 key → 直接取值
    if (formObj.hasOwnProperty(currentId)) {
      targetValue = formObj[currentId];
    } else {
      // 优先级2：没有 componentId 的 key → 找字段名对应的 componentId 再取值
      const matchField = Object.keys(formObj).find(
        (field) => fieldToId[field] === currentId
      );
      if (matchField) targetValue = formObj[matchField];
    }

    // 给组件对象更新 componentValue（直接更新拷贝后的对象，不影响原数据）
    component.componentValue = targetValue;
  });

  // 6. 返回处理后的拷贝数组
  return componentArrCopy;
};

// 显示组件值
export const showComponetValue = (component: any) => {
  if (!component) return "";

  if (
    component.componentType === "custom_input" ||
    component.componentType === "custom_inputMoney" ||
    component.componentType === "custom_inputPassword" ||
    component.componentType === "custom_inputTextarea" ||
    component.componentType === "custom_datePicker" ||
    component.componentType === "custom_dateRangePicker"
  ) {
    return component?.componentValue;
  }
  if (
    component.componentType === "custom_select" ||
    component.componentType === "custom_radio" ||
    component.componentType === "custom_checkbox"
  ) {
    return component.componentSetting.options
      ?.filter((item: any) => component?.componentValue?.includes(item.value))
      ?.map((item: any) => item.label);
  }
};
// 显示字段值
export const showFieldValue = (value: any, component: any) => {
  if (!value || !component) return "";
  if (
    component.componentType === "custom_input" ||
    component.componentType === "custom_inputMoney" ||
    component.componentType === "custom_inputPassword" ||
    component.componentType === "custom_inputTextarea" ||
    component.componentType === "custom_datePicker" ||
    component.componentType === "custom_dateRangePicker"
  ) {
    return value?.toString()?.trim() || "";
  }
  if (
    component.componentType === "custom_select" ||
    component.componentType === "custom_radio" ||
    component.componentType === "custom_checkbox"
  ) {
    return component.componentSetting.options
      ?.filter((item: any) => value?.includes(item.value))
      ?.map((item: any) => item.label);
  }
};

/**
 * 过滤对象数组，只保留指定字段
 * @param {Array} objArray - 原始对象数组
 * @param {Array} keepFields - 要保留的字段数组
 * @returns {Array} 过滤后的新数组
 */
export const filterObjectArrayByFields = (
  objArray: any[],
  keepFields: string[]
) => {
  // 参数校验，避免传入非数组导致报错
  if (!Array.isArray(objArray) || !Array.isArray(keepFields)) {
    console.error("参数错误：必须传入两个数组");
    return [];
  }

  // 遍历数组，处理每个对象
  return objArray.map((item) => {
    // 只处理对象类型的元素
    if (typeof item !== "object" || item === null) {
      return item;
    }

    // 构建新对象，只保留指定字段
    const newObj: any = {};
    keepFields.forEach((field) => {
      // 只保留对象中存在的字段（可选：如果要保留undefined可以去掉这个判断）
      if (item.hasOwnProperty(field)) {
        newObj[field] = item[field];
      }
    });
    return newObj;
  });
};
