import {autocompletion, Completion, CompletionSource} from '@codemirror/autocomplete';
import { html, htmlLanguage } from '@codemirror/lang-html';
import { javascript, javascriptLanguage } from '@codemirror/lang-javascript';
import { json, jsonLanguage } from '@codemirror/lang-json';
import { css, cssLanguage } from '@codemirror/lang-css';
import { java, javaLanguage } from '@codemirror/lang-java';
import { vue, vueLanguage } from '@codemirror/lang-vue';
import { xml, xmlLanguage } from '@codemirror/lang-xml';
import {keywordCompletionSource, MySQL, sql, SQLDialect, SQLNamespace} from '@codemirror/lang-sql';
import {Component, useEffect, useRef} from "react";
import {EditorView, keymap} from "@codemirror/view";
import {Compartment, EditorState, Extension} from "@codemirror/state";
import {basicSetup} from "codemirror";
import {foldGutter} from "@codemirror/language";
import {indentWithTab} from "@codemirror/commands";
import {StyleSpec} from "style-mod";
import {ModalInputValuesProps} from "../../widgets/ModalInputValues";


/*基础接口-START********************************************************************************/
/**
 * 自定义语法提示补全
 */
export interface CustomCompletions {
  // 语言类型，如html、js、css等
  language: string;
  // 变量/函数适用范围, *表示适用所有范围
  scope: string[],
  // 解析时需用到替换占位符的关键字
  key: string,
  // 图标，非必要
  icon?: Component,
  // 搜索标签，一定得以$开头，后面紧跟被搜索的关键字。如"$js-事件监听"，其中"js-"是用来区分适用哪种语言，这里是JS语言
  label: string,
  // 显示标签，语法补全提示时显示的标签
  displayLabel: string,
  // 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
  type: string,
  // 语法补全提示时的变量/函数细节选中时提示信息
  info: string,
  // 语法补全提示时的变量/函数细节描述
  detail: string,
  // 选中后往编辑器插入的内容
  apply: string,
  // 帮助提示信息
  helpInfo: string
}

/**
 * 基础编辑器属性
 */
export interface BaseEditorProps {
      scriptPrefixStr?: string;
      scriptSuffixStr?: string;
      value: string;
      doResize?: any;
      customExtensions?: Extension[];
      customTheme?: {[p: string]: StyleSpec};
      readOnly: boolean;
      language: string;
      extendLanguageConfig?: ExtendLanguageConfig,
      containerId?: string;
      extendCustomCompletions?: CustomCompletions[];
      varArray?: CustomCompletions[];
      funArray?: CustomCompletions[];
      onChange: (value: string) => void;

}


export interface ExtendLanguageConfig {

    /*SQL相关的配置-START********************************************************************************/

    /**
     The [dialect](https://codemirror.net/6/docs/ref/#lang-sql.SQLDialect) to use. Defaults to
     [`StandardSQL`](https://codemirror.net/6/docs/ref/#lang-sql.StandardSQL).
     */
    dialect?: SQLDialect; // 可选方言: 'postgresql', 'sqlite', 'mssql', 'plsql', 'mariadb'
    /**
     You can use this to define the schemas, tables, and their fields
     for autocompletion.
     */
    schema?: SQLNamespace;
    /**
     @hide
     */
    tables?: readonly Completion[];
    /**
     @hide
     */
    schemas?: readonly Completion[];
    /**
     When given, columns from the named table can be completed
     directly at the top level.
     */
    defaultTable?: string;
    /**
     When given, tables prefixed with this schema name can be
     completed directly at the top level.
     */
    defaultSchema?: string;
    /**
     When set to true, keyword completions will be upper-case.
     */
    upperCaseKeywords?: boolean; // 自动大写关键字（如 SELECT）
    /**
     Can be used to customize the completions generated for keywords.
     */
    keywordCompletion?: (label: string, type: string) => Completion;

    /*SQL相关的配置-END********************************************************************************/

    /*原sql-lint中的Parameters的属性-START********************************************************************************/
    // sql: string;
    host?: string;
    user?: string;
    port?: number;
    database?: string;
    driver?: string;
    prefix?: string;
    password?: string;
    verbosity?: number;
    /*原sql-lint中的Parameters的属性-END********************************************************************************/
}

/*语言切换-START********************************************************************************/
// function getLanguageConfig(language: string): any[] {
//   var languageConfig: any[] = [];
//   if (language === 'vue') {
//     languageConfig = [vue(), vueLanguage.data.of({ autocomplete: extendDefaultCompletions })];
//   } else if (language === 'html') {
//     languageConfig = [
//       html(),
//       htmlLanguage.data.of({ autocomplete: extendDefaultCompletions }),
//     ];
//   } else if (language === 'java') {
//     languageConfig = [
//       java(),
//       javaLanguage.data.of({ autocomplete: extendDefaultCompletions }),
//     ];
//   } else if (language === 'mysql') {
//     languageConfig = [sql(), autocompletion({ override: [extendDefaultCompletions_mysql] })];
//   } else if (language === 'javascript') {
//     languageConfig = [
//       javascript(),
//       javascriptLanguage.data.of({
//         autocomplete: extendDefaultCompletions,
//       }),
//     ];
//   } else if (language === 'css') {
//     languageConfig = [css(), cssLanguage.data.of({ autocomplete: extendDefaultCompletions })];
//   } else if (language === 'json') {
//     languageConfig = [
//       json(),
//       jsonLanguage.data.of({ autocomplete: extendDefaultCompletions }),
//     ];
//   } else if (language === 'xml') {
//     languageConfig = [xml(), xmlLanguage.data.of({ autocomplete: extendDefaultCompletions })];
//   }
//
//   return languageConfig;
// }
//
// /**
//  * 扩展默认语法提示补全功能
//  * @param context
//  * @returns {null|{options: [{displayLabel: string, apply: string, label: string, detail: string, type: string},{displayLabel: string, apply: string, label: string, detail: string, type: string},{displayLabel: string, apply: string, label: string, detail: string, type: string},{label: string, type: string},{label: string, type: string, info: string},null,null,...*[]], from: (number|*)}}
//  */
// function extendDefaultCompletions(context: any): any {
//   let before =
//     context.matchBefore(/^\$java/) ||
//     context.matchBefore(/^\$js/) ||
//     context.matchBefore(/^\$html/) ||
//     context.matchBefore(/^\$css/) ||
//     context.matchBefore(/^\$vue/) ||
//     context.matchBefore(/.+?/);
//   // If completion wasn't explicitly started and there
//   // is no word before the cursor, don't open completions.
//   if (!context.explicit && !before) return null;
//   return {
//     from: before ? before.from : context.pos,
//     options: customCompletions,
//     // validFor: /^\$/
//   };
// }
//
// const extendDefaultCompletions_mysql = (context) => {
//   // 调用内置 SQL 补全源
//   const sqlCompletionSource = keywordCompletionSource(MySQL);
//   // 获取 SQL 补全选项
//   const sqlCompletions = sqlCompletionSource(context);
//   const customCompletion = extendDefaultCompletions(context);
//
//   const options = [...(sqlCompletions?.options || []), ...(customCompletion?.options || [])];
//
//   return {
//     from: Math.min(
//       sqlCompletions?.from ?? context.pos,
//       customCompletion?.from ?? context.pos
//     ),
//     to: Math.max(sqlCompletions?.to ?? context.pos, customCompletion?.to ?? context.pos),
//     options,
//   };
// };

/*语言切换-END********************************************************************************/


/**
 * 公式定义
 * 主要用于公式解析和语法补全提示，对应后端定义的公式提供给前端脚本编辑器使用
 */
export interface FormulaDefinition extends CustomCompletions{

    // /**
    //  * 语言
    //  */
    // language: string;
    //
    // /**
    //  * 作用域
    //  */
    // scope: string[];
    //
    // /**
    //  * 公式图标
    //  */
    // icon: string;
    //
    // /**
    //  * 解析时需用到替换占位符的关键字
    //  */
    // key: string;
    //
    // /**
    //  * 公式标签
    //  */
    // label: string;
    //
    // /**
    //  * 显示标签，语法补全提示时显示的标签
    //  */
    // displayLabel: string;
    //
    // /**
    //  * 语法补全提示时的变量/函数类型：class constant enum function interface keyword method namespace property text type variable
    //  */
    // type: string;
    //
    // /**
    //  * 语法补全提示时的变量/函数细节选中时提示信息
    //  */
    // info: string;
    //
    // /**
    //  * 语法补全提示时的变量/函数细节描述
    //  */
    // detail: string;
    //
    // /**
    //  * 选中后往编辑器插入的内容
    //  */
    // apply: string;
    //
    // /**
    //  * 帮助提示信息
    //  */
    // helpInfo: string;

}

export interface ContextSource {

    /**
     * 租户ID
     */
    tenantId: number;

    /**
     * 脚本源名称
     * 可被前后端引用
     * 比如：自定义表单视图名称、自定义对象名称等
     */
    sourceName: string;

    /**
     * 脚本源类名
     * 可被前后端引用，如果为前端所使用，一般则是选择脚本链，脚本链中的脚本可被引用
     * com.xz.jc.products.object.entity.CoFormView=自定义表单视图/com.xz.jc.products.object.entity.CustomObject=自定义对象/com.xz.jc.products.script.entity.MixScriptChain=脚本链 ……
     */
    sourceClass: string;

    /**
     * 脚本源实例表名
     */
    sourceInstanceTable: string;

    /**
     * 脚本源ID
     * 可被前后端引用
     * 比如：自定义表单视图的ID、自定义对象的ID等
     */
    sourceId: string;

    /**
     * 脚本源路径
     * 一般给前端使用，比如：自定义的TSX文件路径、自定义的TS文件路径等
     * /com/xz/jc/products/object/entity/CoFormView.tsx
     */
    sourcePath: string;

    /**
     * 脚本源对象
     * 可被前后端引用
     * 比如：自定义表单视图的实例、自定义对象的实例等
     */
    sourceObject: any;

    /**
     * 是否是通过模板来映射对实例
     * 如果是，则sourceClass为实例类，同时sourceId为实例ID，这种是强制的默认模板与实例的映射关系是1对1关系
     * 主要应对在模板中配置，但是由动态上下文来提供实例ID。比如，在流程模板中配置实例ID占位符，而实例ID由动态上下文提供
     * 在同个List<ContextSource>中，只能有一个isTemplateToInstance为true
     */
    isTemplateToInstance: boolean;

    /**
     * 是否是通过模板来定义实例公式
     * 如果是，则sourceClass为模板类，同时sourceId为模板ID，这种是强制的默认模板与实例的映射关系是1对1关系
     * 在同个List<ContextSource>中，只能有一个isTemplateDefinitionInstanceFormula为true
     */
    isTemplateDefinitionInstanceFormula: boolean;
}

/**
 * 公式定义DTO
 */
export interface FormulaDefinitionListDTO {
    contextSource: ContextSource;
    formulaDefinitionList: FormulaDefinition[];
}


// 条件数据结构接口 - 与FilterCondition.java保持一致
export interface FilterCondition {
    id: string;
    logicalConnectionWord: string;  // 对应Java的logicalConnectionWord
    field: string;                   // 对应Java的field
    condition: string;               // 对应Java的condition
    value: string;                   // 对应Java的value
    childrenFilterConditions?: FilterCondition[];  // 对应Java的childrenFilterConditions
}


export interface MixScriptNode {
    language?: string;
    withNextNodeScriptResultLogic?: string;
    codeName?: string;
    executionType?: string;
    executeMethodName?: string;
    codeDescription?: string;
    scriptStr?: string;
    scriptPrefixStr?: string;
    scriptSuffixStr?: string;
    createTime?: string;
    updateTime?: string;
    creator?: Object;
    modifier?: Object;
    staticPlaceholderMap?: Object;
    statiContextVariablesMap?: Object;
}



export interface CustomFormula {
    id?: string;
    formulaName: string;
    formulaType: string;
    language: string;
    methodName: string;
    scriptContent: string;
    componentConfig: ModalInputValuesProps;
    completionConfig: CustomCompletions;
}