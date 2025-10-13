/**
 * 格式化时间
 * 类别：时间处理函数
 * 案例：
 *      const now = new Date();
 *      $fd#{time_formatDate}(now, "YYYY-MM-DD HH:mm:ss");
 *
 * @param date
 * @param format 返回数据指标有年（YYYY），月（MM），日（DD），时（HH），分（mm），秒（ss）
 * @returns {string}
 */
export const time_formatDate = (date: Date, format = "YYYY-MM-DD") => {
  const formatStr = format;

  let str = formatStr
    .replace(/YYYY/g, date?.getFullYear().toString() || "")
    .replace(/MM/g, ("0" + (date.getMonth() + 1)).slice(-2))
    .replace(/DD/g, ("0" + date.getDate()).slice(-2))
    .replace(/HH/g, ("0" + date.getHours()).slice(-2))
    .replace(/mm/g, ("0" + date.getMinutes()).slice(-2))
    .replace(/ss/g, ("0" + date.getSeconds()).slice(-2));
  // 移除尾部的空格
  return str.trim();
};
/**
 * 将SQL数据转为JS数据
 * @param sqlType 字符串类型
 * @param value
 * @returns {time_formatDate|string|number|*}
 */
export const convertSQLDataToJSData = (sqlType: any, value: any) => {
  switch (sqlType) {
    /*整数类型*/
    case "INT":
    case "SMALLINT":
    case "TINYINT":
    case "MEDIUMINT":
    case "BIGINT":
      return parseInt(value, 10);

    /*浮点数类型*/
    case "FLOAT":
    case "DOUBLE":
    case "DECIMAL":
      return parseFloat(value);

    /*日期和时间类型*/
    case "DATE":
      return time_formatDate(new Date(value), "YYYY-MM-DD");
    case "TIME":
      return time_formatDate(new Date(value), "HH:mm:ss");
    case "DATETIME":
      return time_formatDate(new Date(value), "YYYY-MM-DD HH:mm:ss");
    case "TIMESTAMP":
      return time_formatDate(new Date(value), "YYYY-MM-DD HH:mm:ss");
    case "YEAR":
      return time_formatDate(new Date(value), "YYYY");

    /*枚举和集合类型*/
    /*这两种类型都要填预设的选项值，选项值都统一规范为字符串格式，集合的值可以形如'66,88,168'，枚举类似于单选框，集合类似多选框*/
    case "ENUM":
    case "SET":

    /*字符串类型*/
    case "CHAR":
    case "VARCHAR":
    case "TEXT":
    case "TINYTEXT":
    case "MEDIUMTEXT":
    case "LONGTEXT":
      return value?.toString();

    /*二进制类型*/
    /*通常需要将二进制数据转换为十六进制字符串或 Base64 编码才适用SQL格式，这里统一为Base64编码*/
    case "BINARY":
    case "VARBINARY":
    case "BLOB":
    case "TINYBLOB":
    case "MEDIUMBLOB":
    case "LONGBLOB":
      // 将base64编码转为字符串
      return atob(value);

    /*JSON类型*/
    case "JSON":
      return JSON.parse(value);
    default:
      return value; // 默认直接返回值
  }
};
/**
 * 字段值转给组件值
 * @param fieldComponent
 * @param fieldValue
 * @returns {string[]|undefined|time_formatDate|string|number|*}
 */
export const filedValueToComponentValue = (
  fieldComponent: any,
  fieldValue: any
) => {
  if (fieldComponent?.componentType == "custom_checkbox") {
    if (fieldComponent?.setting?.checkboxType != "single") {
      // 数组
      return convertSQLDataToJSData(
        fieldComponent?.fieldInfo?.fieldType,
        fieldValue
      )?.split(",");
    } else {
      return convertSQLDataToJSData(
        fieldComponent?.fieldInfo?.fieldType,
        fieldValue
      );
    }
  } else if (fieldComponent?.componentType == "custom_select") {
    // 数组
    return convertSQLDataToJSData(
      fieldComponent?.fieldInfo?.fieldType,
      fieldValue
    )?.split(",");
  } else if (fieldComponent?.componentType == "custom_cascader") {
    // 多选
    if (fieldComponent?.setting?.multiple) {
      // 数组-子元素也为数组
      var value = convertSQLDataToJSData(
        fieldComponent?.fieldInfo?.fieldType,
        fieldValue
      );
      return JSON.parse(value);
    } else {
      // 数组
      return convertSQLDataToJSData(
        fieldComponent?.fieldInfo?.fieldType,
        fieldValue
      )?.split(",");
    }
  } else if (fieldComponent?.componentType == "custom_vueBaiduMapPDA") {
    // 返回类型为画图测距侧面积
    if (fieldComponent?.setting?.returnDataType == "measureDA") {
      // JSON格式数据
      var value = convertSQLDataToJSData(
        fieldComponent?.fieldInfo?.fieldType,
        fieldValue
      );
      return JSON.parse(value);
    } else {
      // 字符串
      return convertSQLDataToJSData(
        fieldComponent?.fieldInfo?.fieldType,
        fieldValue
      );
    }
  } else if (fieldComponent?.componentType == "custom_slider") {
    var value = convertSQLDataToJSData(
      fieldComponent?.fieldInfo?.fieldType,
      fieldValue
    );
    // 返回需是整数
    return parseInt(value);
  } else {
    return convertSQLDataToJSData(
      fieldComponent?.fieldInfo?.fieldType,
      fieldValue
    );
  }
};
