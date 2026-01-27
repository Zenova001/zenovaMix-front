/*语言切换-START********************************************************************************/
import {vue} from "@codemirror/lang-vue";
import {html} from "@codemirror/lang-html";
import {java} from "@codemirror/lang-java";
import {MySQL, sql} from "@codemirror/lang-sql";
import {javascript, esLint} from "@codemirror/lang-javascript";
import {json} from "@codemirror/lang-json";
import {css} from "@codemirror/lang-css";
import {xml} from "@codemirror/lang-xml";
import {LanguageSupport, syntaxTree} from "@codemirror/language";
import {CustomCompletions, ExtendLanguageConfig} from "../common/base";
import {php} from "@codemirror/lang-php";
import {python} from "@codemirror/lang-python";
import {go} from "@codemirror/legacy-modes/mode/go";
// import {c} from "@codemirror/lang-c";
import {cpp} from "@codemirror/lang-cpp";
import {rust} from "@codemirror/lang-rust";
import {swift} from "@codemirror/legacy-modes/mode/swift";
import {CODE_EDITOR_LANGUAGE, CodeEditorLanguage} from "./editor_language";
import {typescript} from "@codemirror/legacy-modes/mode/javascript";
import {Diagnostic, linter} from "@codemirror/lint";
import * as eslint_linter_browserify from 'eslint-linter-browserify'
import SQLint from "sql-lint";
import {EditorState, Extension} from "@codemirror/state";


export function getLanguageSupportConfig(
    language: string,
    extendLanguageConfig: ExtendLanguageConfig = { dialect: MySQL, upperCaseKeywords: true }
): LanguageSupport | null {
    let languageConfig:  LanguageSupport | null = null;
    if (language === 'vue') {
        languageConfig = vue();
    } else if (language === 'html') {
        languageConfig = html();
    } else if (language === 'java') {
        languageConfig = java();
    } else if (language === 'sql') {
        languageConfig = sql(extendLanguageConfig); // 使用传入的配置
    } else if (language === 'javascript') {
        languageConfig = javascript();
    } else if (language === 'typescript') {
        // languageConfig = typescript();
    } else if (language === 'css') {
        languageConfig = css();
    } else if (language === 'json') {
        languageConfig = json();
    } else if (language === 'xml') {
        languageConfig = xml();
    }else if (language === 'php') {
        languageConfig = php();
    } else if (language === 'python') {
        languageConfig = python();
    } else if (language === 'go') {
        // languageConfig = go();
    } else if (language === 'c') {
        // languageConfig = c();
    } else if (language === 'cpp') {
        languageConfig = cpp();
    } else if (language === 'rust') {
        languageConfig = rust();
    } else if (language === 'swift') {
        // languageConfig = swift();
    }

    return languageConfig;
}

const createJsEslintConfig = (): eslint_linter_browserify.Linter.FlatConfig[] => {
    return [
        {
            // 扁平配置：仅支持 files/ignores/languageOptions/rules 等顶层字段
            files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx', "**/*.html", "**/*.css"], // 适配的文件
            ignores: ['node_modules/**'],  // 忽略的文件
            languageOptions: {
                // 1. 环境配置（嵌套在 languageOptions 中，而非顶层）
                // env: {
                //     browser: true,  // 启用浏览器环境（window/document 等全局变量）
                //     es2021: true,   // 启用 ES2021 语法支持
                //     node: false     // 禁用 Node 环境（浏览器端无需）
                // },
                // 2. 语法解析配置（嵌套在 languageOptions 中）
                parserOptions: {
                    ecmaVersion: 'latest',
                    sourceType: 'module',
                    ecmaFeatures: {
                        jsx: true, // 支持 JSX 语法（若需检查 React 代码）,
                        tsx: true, // 支持 TSX 语法（若需检查 React 代码）
                        javascript: true, // 支持 JavaScript 语法（若需检查 JavaScript 代码）
                        typescript: true, // 支持 TypeScript 语法（若需检查 TypeScript 代码）
                        html: true, // 支持 HTML 语法（若需检查 HTML 代码）
                        css: true // 支持 CSS 语法（若需检查 CSS 代码）
                    }
                },
                // 3. 全局变量配置（类型必须是 ESLint 允许的字面量类型）
                globals: {
                    React: 'writable',  // ✅ 正确："writable" 是字面量类型（非字符串）
                    ReactDOM: 'writable',
                    window: 'writable',
                    document: 'writable'
                }
            },
            // 4. 规则配置（值必须是 ESLint 允许的 severity 或数组）
            rules: {
                'no-console': 'warn',                // ✅ 正确：severity 为 "warn"
                'no-unused-vars': 'error',            // ✅ 正确：severity 为 "error"
                'semi': ['error', 'always'],          // ✅ 正确：数组格式（规则+选项）
                'quotes': ['error', 'single'],        // ✅ 正确：数组格式（规则+选项）
                'react/prop-types': 'off'             // 若需 React 规则，先关闭（需额外插件）
            }
        }
    ];
};

const jsEslintLinter = (language: string): Extension | null=>{
    let linterConfig: Extension | null = null;
    // 步骤1：创建 ESLint 扁平配置
    const jsEslintConfig = createJsEslintConfig();

    // 步骤2：初始化 eslint-linter-browserify 实例（传入配置）
    const eslintInstance = new eslint_linter_browserify.Linter();

    // 步骤3：适配 @codemirror/lint 的 esLint 函数（传入实例+配置）
    // 注意：esLint 函数需要「能返回诊断信息的函数」，需包装一层
    const eslintChecker = (code: string, options: { filename: string }) => {
        // 调用 ESLint 实例检查代码，传入扁平配置
        // const results = eslintInstance.verify(code, jsEslintConfig, {
        //     filename: options.filename, // 模拟文件名（用于匹配配置中的 files 规则）
        //     fix: false // 关闭自动修复（前端仅需检查，无需修改代码）
        // });
        const results = eslintInstance.verify(code, jsEslintConfig, options.filename);

        // 转换 ESLint 结果为 CodeMirror 所需的 Diagnostic 格式
        return results.map(result => ({
            from: result.line - 1, // CodeMirror 行号从 0 开始，ESLint 从 1 开始
            to: result.line - 1,
            severity: result.severity === 2 ? 'error' : 'warning', // ESLint 2=error，1=warning
            message: result.message,
            actions: result.fix ? [{
                name: '自动修复',
                apply: (view) => {
                    // 若需要支持自动修复，可在此处理 fix 逻辑
                    const fix = result.fix;
                    if (fix) {
                        const { range, text } = fix;
                        view.dispatch({
                            changes: {
                                from: range[0] - 1,
                                to: range[1] - 1,
                                insert: text
                            }
                        });
                    }
                }
            }] : undefined
        } as Diagnostic));
    };

    // 步骤4：创建 CodeMirror Linter 扩展
    linterConfig = linter((view) => {
        // 获取编辑器中的代码
        const code = view.state.doc.toString();
        // 获取文件名（模拟，可根据实际场景修改）
        const filename = `file.${language}`;
        // 调用检查函数返回诊断信息
        return eslintChecker(code, { filename });
    });

    return linterConfig;
};



export function getLinterConfig(
    language: string,
    extendLanguageConfig: ExtendLanguageConfig = { dialect: MySQL, upperCaseKeywords: true, driver: 'mysql' }
):  Extension | null {

    // const regexpLinter = linter(view => {
    //     let diagnostics: Diagnostic[] = []
    //     syntaxTree(view.state).cursor().iterate(node => {
    //         if (node.name === "RegExp") diagnostics.push({
    //             from: node.from,
    //             to: node.to,
    //             severity: "warning",
    //             message: "Regular expressions are FORBIDDEN",
    //             actions: [{
    //                 name: "Remove",
    //                 apply(view, from, to) { view.dispatch({changes: {from, to}}) }
    //             }]
    //         })
    //     })
    //     return diagnostics
    // })


    let linterConfig:  Extension | null = null;
    if (language === 'javascript') {
        // linterConfig = linter(esLint(new eslint_linter_browserify.Linter()));
        linterConfig = jsEslintLinter(language);
    }else if (language === 'sql') {
        // // 自定义 SQL 语法检查逻辑
        // const sqlLinter = linter(async (view) => {
        //     const code = view.state.doc.toString();
        //     try {
        //         // 假设 SQLint 需要基本配置（根据实际库文档调整）
        //         const errors = await SQLint({
        //             sql: code,
        //             driver: extendLanguageConfig.driver, // 根据需要更改数据库驱动
        //         });
        //
        //         return errors.map((error: any) => ({
        //             from: error.position?.start ?? 0,
        //             to: error.position?.end ?? code.length,
        //             message: error.message,
        //             severity: "error",
        //         }));
        //     } catch (e: any) {
        //         return [{
        //             from: 0,
        //             to: code.length,
        //             message: e.message || "SQL linting failed",
        //             severity: "error",
        //         }];
        //     }
        // });
        //
        //
        // linterConfig =  sqlLinter;
    }else if (language === 'typescript') {
        linterConfig = jsEslintLinter(language);
    }else if (language === 'css') {
        linterConfig = jsEslintLinter(language);
    }else if (language === 'html') {
        linterConfig = jsEslintLinter(language);
    }else if (language === 'jsx') {
        linterConfig = jsEslintLinter(language);
    }else if (language === 'tsx') {
        linterConfig = jsEslintLinter(language);
    }

    return linterConfig;
}

export function getCodeEditorLanguageConfig(
    languageStr: string
): any  {
    const language = languageStr as CodeEditorLanguage;
    return CODE_EDITOR_LANGUAGE[language];
}

// export function getAutoCompleteConfig(
//     context: any,
//     customCompletions?: CustomCompletions[]
// ): any  {
//   let before =
//     context.matchBefore(/^\$java/) ||
//     context.matchBefore(/^\$js/) ||
//     context.matchBefore(/^\$html/) ||
//     context.matchBefore(/^\$css/) ||
//     context.matchBefore(/^\$vue/) ||
//     context.matchBefore(/.+?/);
//   // If completion wasn't explicitly started and there
//   // is no word before the cursor, don't open completions.
//     console.log(before);
//   if (!context.explicit && !before) return null;
//   return {
//     from: before ? before.from : context.pos,
//     options: customCompletions,
//     // validFor: /^\$/
//   };
// }

export function getAutoCompleteConfig(
    context: any,
    customCompletions?: CustomCompletions[]
): any  {
    // 匹配任意字符序列（包括字母、数字、下划线、$和中文字符等）
    let before = context.matchBefore(/[\w$\u4e00-\u9fa5]+/);

    // 如果没有匹配到完整的序列，尝试匹配单个字符
    if (!before) {
        const pos = context.pos;
        const textBefore = context.state.sliceDoc(pos - 1, pos);
        if (textBefore.match(/[\w$\u4e00-\u9fa5]/)) {
            before = { from: pos - 1, to: pos, text: textBefore };
        }
    }

    // 保留显式触发的逻辑
    if (!context.explicit && !before) return null;

    // 过滤与输入匹配的补全项
    let filteredOptions = customCompletions;
    if (before && customCompletions) {
        const inputText = before.text.toLowerCase();
        filteredOptions = customCompletions.filter(completion => {
            // 检查是否与key或label匹配
            return (
                completion.key.toLowerCase().startsWith(inputText) ||
                completion.label.toLowerCase().startsWith(inputText) ||
                completion.displayLabel.toLowerCase().startsWith(inputText)
            );
        });
    }

    return {
        from: before ? before.from : context.pos,
        options: filteredOptions,
        // 支持匹配字母、数字、下划线、$符号和中文字符
        validFor: /[\w$\u4e00-\u9fa5]/
    };
}

// /**
//  * 扩展默认语法提示补全功能
//  * @param context
//  * @returns {null|{options: [{displayLabel: string, apply: string, label: string, detail: string, type: string},{displayLabel: string, apply: string, label: string, detail: string, type: string},{displayLabel: string, apply: string, label: string, detail: string, type: string},{label: string, type: string},{label: string, type: string, info: string},null,null,...*[]], from: (number|*)}}
//  */
// function extendDefaultCompletions(context: any): any {
//     let before =
//         context.matchBefore(/^\$java/) ||
//         context.matchBefore(/^\$js/) ||
//         context.matchBefore(/^\$html/) ||
//         context.matchBefore(/^\$css/) ||
//         context.matchBefore(/^\$vue/) ||
//         context.matchBefore(/.+?/);
//     // If completion wasn't explicitly started and there
//     // is no word before the cursor, don't open completions.
//     if (!context.explicit && !before) return null;
//     return {
//         from: before ? before.from : context.pos,
//         options: customCompletions,
//         // validFor: /^\$/
//     };
// }
//
// const extendDefaultCompletions_mysql = (context) => {
//     // 调用内置 SQL 补全源
//     const sqlCompletionSource = keywordCompletionSource(MySQL);
//     // 获取 SQL 补全选项
//     const sqlCompletions = sqlCompletionSource(context);
//     const customCompletion = extendDefaultCompletions(context);
//
//     const options = [...(sqlCompletions?.options || []), ...(customCompletion?.options || [])];
//
//     return {
//         from: Math.min(
//             sqlCompletions?.from ?? context.pos,
//             customCompletion?.from ?? context.pos
//         ),
//         to: Math.max(sqlCompletions?.to ?? context.pos, customCompletion?.to ?? context.pos),
//         options,
//     };
// };

/*语言切换-END********************************************************************************/
