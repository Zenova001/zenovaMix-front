import {updateCustomFormObjectData} from "@/assets/js/system/pc/form/operation/object/processFromObject";
import {
    addCustomObjectDataNormal,
    updateCustomObjectData,
    deleteCustomObjectDataList
} from "@/assets/js/system/pc/object/customObjectData/processCustomObjectData";
import {getAllFormFieldValue} from "@/assets/js/system/pc/form/operation/data/processFormAEVData";
import {ElNotification} from "element-plus";
import JSONPath from "jsonpath";
import exceljs from "exceljs";
import {getKeysToArray} from "@/assets/js/system/common/array/arrayFunction";

let formObject = []

/********此处定义系统默认的函数-START********/

/**
 * 类别：自定义对象引擎函数
 * 案例：
 *      var updateJsonObjectData = {
 *          "jsonObjectString": {
 *              "fd_text":"Knight"
 *          },
 *          "noUpdateColumnName": ["id"]
 *      };
 *      $fd#{customFormObject_bpmUpdateCustomFormObjectData}(updateJsonObjectData);
 *
 * 用于流程事件（具体调用地方可参考：/assets/js/webWorker/processNodeWorker.js）
 * 不用传moduleTemplateId和associatedDataId
 * @param updateJsonObjectData 需要更新的字段JSON数据
 * @returns {Promise<Awaited<Awaited<*>[]|number>[]>}
 */
export async function customFormObject_bpmUpdateCustomFormObjectData(moduleTemplateId, associatedDataId, updateJsonObjectData) {
    // 从store中获取uuid
    var uuid = null;
    // var moduleTemplateId = "$fd#{customFormObject_moduleTemplateId}";
    // var associatedDataId = "$fd#{customFormObject_associatedDataId}";
    console.log("customFormObject_bpmUpdateCustomFormObjectData-moduleTemplateId", moduleTemplateId);
    console.log("customFormObject_bpmUpdateCustomFormObjectData-associatedDataId", associatedDataId);
    return await Promise.all([updateCustomFormObjectData(uuid, moduleTemplateId, associatedDataId, updateJsonObjectData)]);

}

/**
 * 添加自定义表单对象数据
 * @param tableName 自定义表单对象数据表名
 * @param addJsonObjectData 自定义表单对象数据，需要定义主键ID
 * @returns {Promise<*>}
 */
export async function customFormObject_addCustomObjectDataNormal(tableName, addJsonObjectData) {
    // 从store中获取uuid
    var uuid = null;

    if (!(addJsonObjectData?.id)) {
        addJsonObjectData.id = "" + this.$snowflakeAlgorithmObj.getSnowflakeId();
    }

    return await addCustomObjectDataNormal(uuid, tableName, addJsonObjectData);

}

/**
 * 添加自定义表单对象数据
 * @param tableName 自定义表单对象数据表名
 * @param noUpdateColumnName 不参与更新的列名数组
 * @param updateJsonObjectData 需要更新的字段JSON数据，以属性id作为唯一的识别标识
 * @returns {Promise<*>}
 */
export async function customFormObject_updateCustomObjectData(tableName, updateJsonObjectData, noUpdateColumnName = []) {
    // 从store中获取uuid
    var uuid = null;

    return await updateCustomObjectData(uuid, tableName, noUpdateColumnName, updateJsonObjectData);

}

/**
 * 删除自定义表单对象数据
 * @param tableName 数据库表名
 * @param objectIdList 对象ID数组
 * @returns {Promise<*>}
 */
export async function customFormObject_deleteCustomObjectDataList(tableName, objectIdList = []) {
    // 从store中获取uuid
    var uuid = null;

    return await deleteCustomObjectDataList(uuid, tableName, objectIdList);

}

/**
 * AJAX请求函数
 * @param type 请求类型，GET/POST/PUT/DELETE/PATCH/HEAD/OPTIONS/TRACE/CONNECT
 * @param url 请求地址
 * @param data 请求数据，JSON格式
 * @param dataType 返回数据类型，json/text/xml/html/script/jsonp/其他
 * @param extendProps 扩展参数，JSON格式，参考jQuery的ajax方法
 * @returns {*}
 */
export function requestFun_ajaxRequest(type, url, data, dataType, extendProps) {
    /*
        $.ajax({
            async: true,
            type: 'GET',
            url: "https://api.map.baidu.com/place/v2/suggestion",
            data: {
                query: queryString,
                region: "北京市",
                city_limit: false,
                output: "json",
                ak: "Yp57V71dkOPiXjiN8VdcFRsVELzlVNKK",
            },
            dataType:"jsonp",
            timeout: 30000,
            success: function(data, textStatus, jqXHR) {
                // successFun(data, textStatus, jqXHR);
            },
            error: function(jqXHR, textStatus, errorThrown) {
                // errorFun(jqXHR, textStatus, errorThrown);
            },
            complete: function(jqXHR, textStatus) {
                // completeFun(jqXHR, textStatus);
            },
            beforeSend: function(jqXHR, settings) {
                // beforeSendFun(jqXHR, settings);
            },
        })
    */
    if (extendProps?.url) {
        ElNotification({
            title: 'AJAX请求函数',
            type: 'error',
            message: `失败：extendProps里不能存在url属性。`,
            duration: 2000,
        });
        return;
    }

    return $.ajax({
        async: true,
        type: type,
        url: url,
        data: data,
        dataType: dataType,
        timeout: 30000,
        ...extendProps
    });

}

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
export function time_formatDate(date, format = "YYYY-MM-DD") {
    // const formatStr =
    //     format +
    //     " " +
    //     "HH:mm:ss"; // 默认包括时间部分
    const formatStr = format;

    let str = formatStr
        .replace(/YYYY/g, date.getFullYear())
        .replace(/MM/g, ("0" + (date.getMonth() + 1)).slice(-2))
        .replace(/DD/g, ("0" + date.getDate()).slice(-2))
        .replace(/HH/g, ("0" + date.getHours()).slice(-2))
        .replace(/mm/g, ("0" + date.getMinutes()).slice(-2))
        .replace(/ss/g, ("0" + date.getSeconds()).slice(-2));

    // 移除尾部的空格
    return str.trim();
}

/**
 * 将时间格式化成【年-月-日 时:分:秒】
 * @param date
 * @returns {string}
 */
export function time_formatDate_YMDhms(date) {
    return time_formatDate(date, "YYYY-MM-DD HH:mm:ss");
}

/**
 * 将时间格式化成【年-月-日】
 * @param date
 * @returns {string}
 */
export function time_formatDate_YMD(date) {
    return time_formatDate(date, "YYYY-MM-DD");
}

/**
 * 将时间格式化成【时:分:秒】
 * @param date
 * @returns {string}
 */
export function time_formatDate_hms(date) {
    return time_formatDate(date, "HH:mm:ss");
}

/**
 * 打印表格数据
 * @param tableName
 * @return {string}
 * */
export function data_printData_excel(tableName='') {
    const workbook = new exceljs.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');
    // 设置打印属性
    worksheet.pageSetup = {
        orientation: 'landscape', // 打印方向：横向（landscape）或纵向（portrait）
        fitToPage: true, // 是否缩放以适应页面
        fitToWidth: 1, // 宽度适应页面的比例（1 表示一页宽）
        fitToHeight: 1, // 高度适应页面的比例（1 表示一页高）
        paperSize: 9, // 纸张大小（9 是 A4）
        margins: {
            left: 0.7, // 左边距（英寸）
            right: 0.7, // 右边距（英寸）
            top: 0.75, // 上边距（英寸）
            bottom: 0.75, // 下边距（英寸）
            header: 0.3, // 页眉边距（英寸）
            footer: 0.3, // 页脚边距（英寸）
        },
        printArea: 'A1:C4', // 打印区域（例如：A1:C4）
        printTitles: {
            rows: '1:1', // 每页打印的标题行（例如：第一行）
            columns: 'A:A', // 每页打印的标题列（例如：第一列）
        },
    };
    // 添加表头
    const data = formObject.filter(item=>item.label === tableName)[0]?.setting?.data ?? []
    worksheet.columns = getKeysToArray(data)
    data.forEach((item) => worksheet.addRow(item))
    // 保存文件
    workbook.xlsx.writeBuffer().then((buffer) => {
        // 创建一个 Blob 对象
        const blob = new Blob([buffer], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});

        // 创建一个下载链接
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'output.xlsx'; // 设置下载文件名
        a.click();

        // 释放 URL 对象
        URL.revokeObjectURL(url);
        console.log('Excel 文件已下载');
    }).catch((err) => {
        console.error('保存文件时出错：', err);
    });
}

/********此处定义系统默认的函数-END********/


/********此处定义函数在编辑器的语法提示数据，与上方定义的函数一一对应-START********/

export const fFunJsonArray_default = [
    {
        // 类别名称
        "categoryName": "请求函数",
        // 类别适用范围, *表示适用所有范围
        "categoryScope": ["*"],
        // 编辑器上语法提示的信息数组
        "vfArray": [
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "requestFun_ajaxRequest",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-AJAX请求",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "AJAX请求",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "封装了jQuery的ajax方法",
                // 语法补全提示时的变量/函数细节描述
                "detail": "封装了jQuery的ajax方法",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{requestFun_ajaxRequest}($fd#{请求类型},$fd#{请求地址},$fd#{请求数据},$fd#{返回数据类型},$fd#{扩展参数})",
                // 帮助提示信息
                "helpInfo": `?参数-$fd#{请求类型}【请求类型，GET/POST/PUT/DELETE/PATCH/HEAD/OPTIONS/TRACE/CONNECT】
                     \n?参数-$fd#{请求地址}【请求地址，字符串形式】
                     \n?参数-$fd#{请求数据}【请求数据，JSON格式】
                     \n?参数-$fd#{返回数据类型}【请求数据，json/text/xml/html/script/jsonp/其他】
                     \n?参数-$fd#{扩展参数}【扩展参数，JSON格式，参考jQuery的ajax方法，可以为空】
                     \n案例【
                     var type = 'GET';
                     var data = null;
                     var dataType = 'jsonp';
                     var url = 'http://rap2api.taobao.org/app/mock/314866/getUserInfo';
                     var extendProps = {
                        async: true,
                        timeout: 30000,
                        success: function(data, textStatus, jqXHR) {
                            console.log("请求成功:", data, textStatus, jqXHR);
                        },
                        error: function(jqXHR, textStatus, errorThrown) {
                            console.log("请求失败:", jqXHR, textStatus, errorThrown);
                        }
                     };
                     
                     // 第一种调用方法
                     $fd#{requestFun_ajaxRequest}(type,url,data,dataType,extendProps);
                     
                     // 第二种调用方法
                     $fd#{requestFun_ajaxRequest}(type,url,data,dataType,{})
                        .done(function(data, textStatus, jqXHR) {
                          console.log('请求成功:', data, textStatus, jqXHR);
                        })
                        .fail(function(jqXHR, textStatus, errorThrown) {
                          console.error('请求失败:', jqXHR, textStatus, errorThrown);
                        })
                        .always(function(jqXHR, textStatus) {
                          console.log('请求完成:', jqXHR, textStatus);
                        });
                     \n】`
            },
        ]
    },
    {
        // 类别名称
        "categoryName": "自定义对象引擎函数",
        // 类别适用范围, *表示适用所有范围
        "categoryScope": ["*"],
        // 编辑器上语法提示的信息数组
        "vfArray": [
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "customFormObject_bpmUpdateCustomFormObjectData",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-更新流程关联的表单对象数据",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "更新流程关联的表单对象数据",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "用于流程事件，更新关联的表单对象数据",
                // 语法补全提示时的变量/函数细节描述
                "detail": "用于流程事件，更新关联的表单对象数据",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{customFormObject_bpmUpdateCustomFormObjectData}('$fd#{customFormObject_moduleTemplateId}','$fd#{customFormObject_associatedDataId}',\nupdateJsonObjectData)",
                // 帮助提示信息
                "helpInfo": `?参数-$fd#{customFormObject_moduleTemplateId}【模块模板ID，在流程事件中可保留'$fd#{customFormObject_moduleTemplateId}'作为占位符会被后台逻辑处理，替换成当前流程关联的模块模板ID】
                     \n?参数-$fd#{customFormObject_associatedDataId}【关联数据ID，在流程事件中可保留'$fd#{customFormObject_associatedDataId}'作为占位符会被后台逻辑处理，替换成当前流程关联的表单数据ID】
                     \n?参数-updateJsonObjectData【需要更新的字段JSON数据,有着jsonObjectString和noUpdateColumnName两个固定的键需要传】
                     \n案例【
                     \nvar updateJsonObjectData = {
                                "jsonObjectString": {
                                    "fd_text":"Knight"
                                },
                                "noUpdateColumnName": ["id"]
                            };
                     \n$fd#{customFormObject_bpmUpdateCustomFormObjectData}('$fd#{customFormObject_moduleTemplateId}','$fd#{customFormObject_associatedDataId}',updateJsonObjectData);
                     \n】`
            },
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "customFormObject_addCustomObjectDataNormal",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-新增自定义对象数据",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "新增自定义对象数据",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "JSON对象数据需要定义主键ID",
                // 语法补全提示时的变量/函数细节描述
                "detail": "JSON对象数据需要定义主键ID",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{customFormObject_addCustomObjectDataNormal}($fd#{数据库表名}, $fd#{JSON对象数据})",
                // 帮助提示信息
                "helpInfo": `?参数-$fd#{数据库表名}【数据库表名，得是数据库中存在的表名，否则会报错】
                     \n?参数-$fd#{JSON对象数据}【JSON对象数据，JSON格式，需定义id属性】
                     \n案例【
                     const objectJsonData = {
                        "id": "12345678",
                        "fd_test_a": "你好",
                        "fd_test_b": "hello world",
                        "creater": JSON.stringify({"uuid":"123456","id":"11","userName":"爱因斯坦"}),
                        "modified_by": JSON.stringify({"uuid":"123456","id":"11","userName":"爱因斯坦"}),
                        "status": 0,
                      };
                      const tableName = "test_table";
                      $fd#{customFormObject_addCustomObjectDataNormal}(tableName, objectJsonData);
                     \n】`
            },
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "customFormObject_updateCustomObjectData",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-更新自定义对象数据",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "更新自定义对象数据",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "JSON对象数据需要有id属性",
                // 语法补全提示时的变量/函数细节描述
                "detail": "JSON对象数据需要有id属性",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{customFormObject_updateCustomObjectData}($fd#{数据库表名}, $fd#{JSON对象数据}), $fd#{不参与更新的列名数组})",
                // 帮助提示信息
                "helpInfo": `?参数-$fd#{数据库表名}【数据库表名，得是数据库中存在的表名，否则会报错】
                     \n?参数-$fd#{JSON对象数据}【JSON对象数据，JSON格式，需定义id属性】
                     \n?参数-$fd#{不参与更新的列名数组}【不参与更新的列名数组，JSON数组格式，记录不参与更新的列名称，数组可允许为空】
                     \n案例【
                     const objectJsonData = {
                        "id": "12345678",
                        "fd_test_a": "你好",
                        "fd_test_b": "hello world",
                        "creater": JSON.stringify({"uuid":"123456","id":"11","userName":"爱因斯坦"}),
                        "modified_by": JSON.stringify({"uuid":"123456","id":"11","userName":"爱因斯坦"}),
                        "status": 0,
                      };
                      const tableName = "test_table";
                      const noUpdateColumnName = [];
                      $fd#{customFormObject_updateCustomObjectData}(tableName, objectJsonData, noUpdateColumnName);
                     \n】`
            },
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "customFormObject_deleteCustomObjectDataList",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-删除自定义对象数据",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "删除自定义对象数据",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "根据对象的id数组来删除对象",
                // 语法补全提示时的变量/函数细节描述
                "detail": "根据对象的id数组来删除对象",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{customFormObject_deleteCustomObjectDataList}($fd#{数据库表名}, $fd#{对象ID数组})",
                // 帮助提示信息
                "helpInfo": `?参数-$fd#{数据库表名}【数据库表名，得是数据库中存在的表名，否则会报错】
                     \n?参数-$fd#{对象ID数组}【对象ID数组，JSON数组格式，记录需要删除的对象ID】
                     \n案例【
                      const tableName = "test_table";
                      const objectIdArray = ['11','22','33'];
                      $fd#{customFormObject_deleteCustomObjectDataList}(tableName, objectIdArray);
                     \n】`
            },
        ],
    },
    {
        // 类别名称
        "categoryName": "时间处理函数",
        // 类别适用范围, *表示适用所有范围
        "categoryScope": ["*"],
        // 编辑器上语法提示的信息数组
        "vfArray": [
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "time_formatDate",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-格式化时间",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "格式化时间",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "返回数据指标有年（YYYY），月（MM），日（DD），时（HH），分（mm），秒（ss）",
                // 语法补全提示时的变量/函数细节描述
                "detail": "返回数据指标有年（YYYY），月（MM），日（DD），时（HH），分（mm），秒（ss）",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{time_formatDate}(时间,'format格式')",
                // 帮助提示信息
                "helpInfo": `?参数-时间 【时间参数，如new Dete()】
                     \n?参数-format格式【字符串，如"YYYY-MM-DD HH:mm:ss"】
                     \n案例【
                     \nconst now = new Date();
                     \n$fd#{time_formatDate}(now, "YYYY-MM-DD HH:mm:ss");
                     \n】`
            },
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "time_formatDate_YMDhms",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-格式时间为年月日时分秒",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "格式时间为年月日时分秒",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "将时间格式化成【年-月-日 时:分:秒】",
                // 语法补全提示时的变量/函数细节描述
                "detail": "将时间格式化成【年-月-日 时:分:秒】",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{time_formatDate_YMDhms}(时间)",
                // 帮助提示信息
                "helpInfo": `?参数-时间 【时间参数，如new Dete()】
                     \n案例【
                     \nconst now = new Date();
                     \n$fd#{time_formatDate_YMDhms}(now);
                     \n】`
            },
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "time_formatDate_YMD",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-格式时间为年月日",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "格式时间为年月日",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "将时间格式化成【年-月-日】",
                // 语法补全提示时的变量/函数细节描述
                "detail": "将时间格式化成【年-月-日】",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{time_formatDate_YMD}(时间)",
                // 帮助提示信息
                "helpInfo": `?参数-时间 【时间参数，如new Dete()】
                     \n案例【
                     \nconst now = new Date();
                     \n$fd#{time_formatDate_YMD}(now);
                     \n】`
            },
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "time_formatDate_hms",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-格式时间为时分秒",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "格式时间为时分秒",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "将时间格式化成【时:分:秒】",
                // 语法补全提示时的变量/函数细节描述
                "detail": "将时间格式化成【时:分:秒】",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{time_formatDate_hms}(时间)",
                // 帮助提示信息
                "helpInfo": `?参数-时间 【时间参数，如new Dete()】
                     \n案例【
                     \nconst now = new Date();
                     \n$fd#{time_formatDate_hms}(now);
                     \n】`
            },
        ],
    },
    {
        // 类别名称
        "categoryName": "输出Excel处理函数",
        // 类别适用范围, *表示适用所有范围
        "categoryScope": ["*"],
        // 编辑器上语法提示的信息数组
        "vfArray": [
            {
                // 变量/函数适用范围, *表示适用所有范围
                "vfScope": ["*"],
                // 解析时需用到替换占位符的关键字
                "key": "data_printData_excel",
                // 图标，非必要
                "icon": "functionIcon",
                // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
                "label": "$js-打印Excel",
                // 显示标签，语法补全提示时显示的标签
                "displayLabel": "打印Excel",
                // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
                "type": "function",
                // 语法补全提示时的变量/函数细节选中时提示信息
                "info": "返回excel数据表格",
                // 语法补全提示时的变量/函数细节描述
                "detail": "返回excel数据表格",
                // 选中后往编辑器插入的内容
                "apply": "$fd#{data_printData_excel}(表名)",
                // 帮助提示信息
                "helpInfo": `?参数-数组 【字符串参数，如表1】
                     \n?参数-format格式【字符串参数，如表1】
                     \n案例【
                     \n表格1
                     \n$fd#{data_printData_excel}('');
                     \n】`
            },
        ],
    },
]

/********此处定义函数在编辑器的语法提示数据，与上方定义的函数一一对应-END********/


/********初始化占位符替换函数Map，与上方定义的函数一一对应-START********/
/**
 * map-key：一般以函数名作为key
 * map-value：指明函数的引用路径，一般以当前JS文件名+函数名
 *  fDefaultFun.customFormObject_bpmUpdateCustomFormObjectData
 *   fDefaultFun：当前JS文件名
 *   customFormObject_bpmUpdateCustomFormObjectData：为当前JS文件定义的函数名*/
export function initFunMap(map) {

    map.set("requestFun_ajaxRequest", "fDefaultFun.requestFun_ajaxRequest");

    map.set("customFormObject_bpmUpdateCustomFormObjectData", "fDefaultFun.customFormObject_bpmUpdateCustomFormObjectData");
    map.set("customFormObject_addCustomObjectDataNormal", "fDefaultFun.customFormObject_addCustomObjectDataNormal");
    map.set("customFormObject_updateCustomObjectData", "fDefaultFun.customFormObject_updateCustomObjectData");
    map.set("customFormObject_deleteCustomObjectDataList", "fDefaultFun.customFormObject_deleteCustomObjectDataList");

    map.set("time_formatDate", "fDefaultFun.time_formatDate");
    map.set("time_formatDate_YMDhms", "fDefaultFun.time_formatDate_YMDhms");
    map.set("time_formatDate_YMD", "fDefaultFun.time_formatDate_YMD");
    map.set("time_formatDate_hms", "fDefaultFun.time_formatDate_hms");
    map.set("data_printData_excel", "fDefaultFun.data_printData_excel");

    return map;
}

export function initViewFormObjectInfo(formList) {
    formObject = formList
}


/********初始化占位符替换函数Map，与上方定义的函数一一对应-END********/



