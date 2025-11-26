interface FieldMap {
  fieldName: string;
  fieldShowName: string;
  id: number;
}
const replaceFieldStr = (str: string, map: FieldMap[]) => {
  // 正则表达式：匹配 $fieldName#(id) 格式
  // 正则说明：
  // \$ 匹配 $ 符号（转义，因为 $ 是正则特殊字符）
  // (\w+) 匹配 fieldName（字母、数字、下划线，捕获为分组1）
  // #\( 匹配 \#( 字符（( 需转义）
  // (\d+) 匹配 id（数字，捕获为分组2）
  // \) 匹配 ) 字符（转义）
  const regex = /\$(\w+)#\((\d+)\)/g;

  // 替换逻辑：对每个匹配结果执行回调
  return str.replace(regex, (match, fieldName, id) => {
    // 1. 在数组中查找：fieldName 和 id 都匹配的项
    const matchedItem = map.find(
      (item) => item.fieldName === fieldName && item.id === id
    );

    // 2. 找到则返回 $ + fieldShowName，未找到则保留原字符串
    return matchedItem ? `$${matchedItem.fieldShowName}` : match;
  });
};
export default replaceFieldStr;
