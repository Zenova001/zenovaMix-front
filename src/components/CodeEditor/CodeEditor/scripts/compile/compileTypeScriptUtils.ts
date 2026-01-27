import * as ts from 'typescript';
import {ContextSource, MixScriptNode} from "../common/base";
import * as eslint_linter_browserify from 'eslint-linter-browserify';







// 代码检查结果接口
export interface ValidationResult {
    // 是否通过检查
    isValid: boolean;
    // 检查结果消息
    message: string;
    // TypeScript编译错误
    tsErrors?: Array<{
        message: string;
        line: number;
        column: number;
        isCritical: boolean; // 新增：是否影响实际运行，为true时表示影响实际运行，为false时表示不影响实际运行
    }>;
    // ESLint检查错误和警告
    eslintResults?: ESLintResult[];
}

// ESLint结果项类型
export type ESLintResult = {
    message: string;
    line: number;
    column: number;
    severity: 'error' | 'warning';
    ruleId: string;
    isCritical: boolean; // 新增：是否影响实际运行
};



// 沙盒执行配置接口
export interface SandboxConfig {
    // 是否限制执行时间（毫秒）
    timeout?: number;
    // 允许访问的全局对象白名单
    allowedGlobals?: string[];
    // 是否启用严格模式
    strictMode?: boolean;
}

// 类型定义
export interface ModuleMap {
    [key: string]: string;
}

interface ModuleExports {
    default?: any;
    [key: string]: any;
}

// 导入映射表接口
interface ImportMap {
    [key: string]: () => Promise<any>;
}

/**
 * 根据安全路径筛选基础导入映射表，返回新的CompileTypeScriptUtils实例
 * @param moduleMap - 模块映射表
 * @param baseImportMap - 基础导入映射表
 * @param safePaths - 安全路径数组
 * @returns 新的CompileTypeScriptUtils实例
 */
export const getCompileTypeScriptUtilsInstanceOfBaseImportMapFilterBySafePaths = (moduleMap: ModuleMap, baseImportMap: ImportMap, safePaths: string[]) => {

    // 根据importPaths筛选出需要的模块，构建最终的importMap
    const importMap = Object.fromEntries(
        safePaths
            .filter(path => baseImportMap[path as keyof typeof baseImportMap] !== undefined)
            .map(path => [path, baseImportMap[path as keyof typeof baseImportMap]])
    );

    return new CompileTypeScriptUtils(moduleMap, safePaths, importMap);
};

/**
 * 根据安全路径和上下文源列表筛选基础导入映射表，返回新的CompileTypeScriptUtils实例
 * @param moduleMap - 模块映射表
 * @param baseImportMap - 基础导入映射表
 * @param safePaths - 安全路径数组
 * @param contextSourceList - 上下文源列表
 * @returns 新的CompileTypeScriptUtils实例
 */
export const getCompileTypeScriptUtilsInstanceOfBaseImportMapFilterBySafePathsAndContextSourceList = (moduleMap: ModuleMap, baseImportMap: ImportMap, safePaths: string[], contextSourceList?: ContextSource[]) => {

    if(contextSourceList){
        contextSourceList.forEach(contextSource => {
            safePaths.push(contextSource.sourcePath);
        });
    }

    // 根据importPaths筛选出需要的模块，构建最终的importMap
    const importMap = Object.fromEntries(
        safePaths
            .filter(path => baseImportMap[path as keyof typeof baseImportMap] !== undefined)
            .map(path => [path, baseImportMap[path as keyof typeof baseImportMap]])
    );

    return new CompileTypeScriptUtils(moduleMap, safePaths, importMap);
};

export class CompileTypeScriptUtils {

    private moduleMap: ModuleMap;
    private safePaths: string[];
    private importMap: ImportMap;
    private eslint: any;

    constructor(moduleMap: ModuleMap, safePaths: string[], importMap?: ImportMap) {
        this.moduleMap = moduleMap;
        this.safePaths = safePaths;
        this.importMap = importMap || {};

        // 初始化ESLint实例
        this.eslint = new eslint_linter_browserify.Linter();

    }

    // constructor(moduleMap: ModuleMap, safePaths: string[], baseImportMap?: ImportMap) {
    //     this.moduleMap = moduleMap;
    //     this.safePaths = safePaths;
    //     this.baseImportMap = baseImportMap || {};
    // }

    // 添加导入映射表条目
    addImportMapping = (modulePath: string, importFn: () => Promise<any>) => {
        this.importMap[modulePath] = importFn;
    };

    // 批量添加导入映射表条目
    addImportMappings = (mappings: ImportMap) => {
        this.importMap = { ...this.importMap, ...mappings };
    };



    // 使用 TypeScript 编译器转译 TS 代码
    transpileWithTypescript = (code: string, moduleName: string): string => {
        try {
            const result = ts.transpileModule(code, {
                compilerOptions: {
                    target: ts.ScriptTarget.ES2020,
                    module: ts.ModuleKind.ESNext,
                    moduleResolution: ts.ModuleResolutionKind.NodeJs,
                    esModuleInterop: true,
                    skipLibCheck: true,
                    forceConsistentCasingInFileNames: true,
                    removeComments: true, // 移除注释
                    noEmitHelpers: true,  // 不生成辅助函数
                    strict: false         // 降低严格模式要求以避免转换错误


                    // target: ts.ScriptTarget.ES2020,
                    // module: ts.ModuleKind.CommonJS,
                    // esModuleInterop: true,
                    // allowSyntheticDefaultImports: true,
                    // strict: true,
                    // noImplicitAny: false,
                    // removeComments: true,  // 确保移除注释
                    // preserveConstEnums: true,
                    // suppressImplicitAnyIndexErrors: true,
                    // skipLibCheck: true,
                    // skipDefaultLibCheck: true,
                    // resolveJsonModule: true,
                    // moduleResolution: ts.ModuleResolutionKind.NodeJs,
                    // allowImportingTsExtensions: true,
                    // noEmit: false,
                    // declaration: false,
                    // declarationMap: false,
                    // sourceMap: false,
                },
                fileName: moduleName
            });

            if (result.diagnostics && result.diagnostics.length > 0) {
                const errors = result.diagnostics
                    .filter(diagnostic => diagnostic.category === ts.DiagnosticCategory.Error)
                    .map(diagnostic => {
                        const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
                        return `TS错误: ${message}`;
                    });

                if (errors.length > 0) {
                    console.warn('TypeScript警告:', errors.join('\n'));
                    // 只打印警告，不抛出错误，以便尽可能地继续执行
                }
            }

            return result.outputText;
        } catch (error) {
            console.error('TypeScript 转译失败:', error);
            throw error;
        }
    };

    // 解析导入语句
    parseImports = (code: string): string[] => {
        const importRegex = /import\s+.*?\s+from\s+['"](.*?)['"]/g;
        const imports: string[] = [];
        let match;

        while ((match = importRegex.exec(code)) !== null) {
            imports.push(match[1]);
        }

        return imports;
    };

    // 安全的代码转换函数 - 增强版
    transformModuleCode = (code: string): string => {
        let transformedCode = code;

        try {
            // 1. 预处理：移除接口定义，这些在JavaScript中无效
            transformedCode = transformedCode.replace(
                /interface\s+\w+\s*{[^}]*}\s*;/gs,
                ''
            );

            // 2. 移除类型注解
            transformedCode = transformedCode.replace(/:\s*\w+((\[\])*)/g, '');

            // 3. 处理命名导入：import { name1, name2 as alias } from 'module'
            transformedCode = transformedCode.replace(
                /import\s+({[^}]*})\s+from\s+['"](.*?)['"];/g,
                (match, importsStr, path) => {
                    const imports = importsStr.replace(/\s+/g, '').split(',');
                    return `const ${importsStr} = require('${path}');`;
                }
            );

            // 4. 处理默认导入：import name from 'module'
            transformedCode = transformedCode.replace(
                /import\s+(\w+)\s+from\s+['"](.*?)['"];/g,
                (match, name, path) => `const ${name} = require('${path}').default;`
            );

            // 5. 处理命名空间导入：import * as name from 'module'
            transformedCode = transformedCode.replace(
                /import\s+\*\s+as\s+(\w+)\s+from\s+['"](.*?)['"];/g,
                (match, name, path) => `const ${name} = require('${path}');`
            );

            // 6. 处理默认导出：export default value
            transformedCode = transformedCode.replace(
                /export\s+default\s+(.*?);/g,
                'module.exports.default = $1;'
            );

            // 7. 处理命名导出：export const name = value
            transformedCode = transformedCode.replace(
                /export\s+const\s+(\w+)\s*=/g,
                'module.exports.$1 ='
            );

            // 8. 处理函数导出：export function name() {}
            transformedCode = transformedCode.replace(
                /export\s+function\s+(\w+)(\s*\([^)]*\)\s*{)/g,
                'module.exports.$1 = function $1$2'
            );

            // 9. 处理类导出：export class Name {}
            transformedCode = transformedCode.replace(
                /export\s+class\s+(\w+)/g,
                'module.exports.$1 = class $1'
            );

            // 10. 处理导出语句：export { name1, name2 as alias }
            transformedCode = transformedCode.replace(
                /export\s+\{([^}]+)\}\s*;/g,
                (match, exportsContent) => {
                    // 清理导出内容，移除多余的空格
                    const cleanExportsContent = exportsContent.replace(/\s+/g, '');
                    const exports = cleanExportsContent.split(',');

                    const exportLines = exports.map((exp: string) => {
                        if (exp.includes('as')) {
                            // 处理别名导出: name as alias
                            const [original, alias] = exp.split('as').map(part => part.trim());
                            return `module.exports.${alias} = ${original};`;
                        }
                        // 处理普通命名导出: name
                        return `module.exports.${exp} = ${exp};`;
                    });

                    return exportLines.join('\n');
                }
            );

        } catch (error) {
            console.error('代码转换失败:', error);
            throw error;
        }

        return transformedCode;
    };


    // 执行模块代码 - 支持动态导入优化版
    executeModule = async (modulePath: string, logger: (message: string) => void): Promise<ModuleExports> => {
        try {

            // 检查路径安全性
            if (this.safePaths.length > 0 && !this.safePaths.includes(modulePath)) {
                throw new Error(`模块路径不安全: ${modulePath}`);
            }

            // 尝试直接动态导入（绕过代码字符串转换）
            let moduleExports: ModuleExports = {};

            try {

                // 尝试直接动态导入模块
                const dynamicModule = await import(modulePath);
                moduleExports = { ...dynamicModule };
                logger(`成功直接导入模块: ${modulePath}\n`);
            } catch (directImportError) {
                // 直接导入失败，回退到原有的代码字符串解析和执行方式
                logger(`直接导入失败，使用代码字符串解析: ${directImportError}\n`);

                // 尝试获取文件内容
                let moduleCode = this.moduleMap[modulePath];

                // 如果 moduleMap 中没有找到模块，尝试使用导入映射表
                if (!moduleCode) {
                    logger(`模块 ${modulePath} 在 moduleMap 中未找到，尝试使用导入映射表\n`);

                    // 检查导入映射表
                    if (this.importMap[modulePath]) {
                        logger(`使用导入映射表加载模块: ${modulePath}\n`);
                        const importedModule = await this.importMap[modulePath]();
                        return importedModule;
                    }

                    throw new Error(`模块 ${modulePath} 未找到`);
                }


                // 转译模块代码
                const jsCode = this.transpileWithTypescript(moduleCode, modulePath);
                logger(`模块原始 JS 代码:\n${jsCode}\n`);

                // 转换模块代码
                const transformedCode = this.transformModuleCode(jsCode);
                logger(`模块转换后代码:\n${transformedCode}\n`);

                // 解析模块的导入
                const imports = this.parseImports(jsCode);

                // 递归加载依赖模块
                const dependencies: { [key: string]: ModuleExports } = {};
                for (const importPath of imports) {
                    const dependencyModule = await this.executeModule(importPath, logger);
                    dependencies[importPath] = dependencyModule;
                }

                // 创建模块执行环境
                const module = { exports: {} };

                // 创建 require 函数
                const require = (path: string): ModuleExports => {
                    if (!dependencies[path]) {
                        throw new Error(`模块 ${path} 未找到`);
                    }
                    return dependencies[path];
                };

                logger(`模块 ${modulePath} 准备执行...\n`);

                try {
                    // 创建执行函数
                    const executeFunction = new Function(
                        'exports',
                        'require',
                        'module',
                        '__filename',
                        '__dirname',
                        '"use strict";\n' + transformedCode
                    );

                    // 执行模块代码
                    executeFunction(module.exports, require, module, modulePath, '');
                    moduleExports = module.exports;
                } catch (execError) {
                    logger(`模块执行错误: ${execError}\n`);
                    logger(`错误代码预览:\n${transformedCode.substring(0, 200)}...\n`);
                    throw execError;
                }
            }


            return moduleExports;
        } catch (error) {
            const errorMsg = error instanceof Error ? error.message : '未知错误';
            logger(`\n模块执行失败 ${modulePath}: ${errorMsg}\n`);
            throw error;
        }
    };

    // 执行主脚本 - 优化版
    executeMainScript = async (scriptCode: string, logger: (message: string) => void): Promise<ModuleExports> => {
        try {
            // 转译主脚本
            const jsCode = this.transpileWithTypescript(scriptCode, 'main.ts');
            logger(`主脚本原始 JS 代码:\n${jsCode}\n`);

            // 转换主脚本代码
            const transformedCode = this.transformModuleCode(jsCode);
            logger(`主脚本转换后代码:\n${transformedCode}\n`);

            // 解析主脚本的导入
            const imports = this.parseImports(jsCode);

            // 递归加载依赖模块
            const dependencies: { [key: string]: ModuleExports } = {};
            for (const importPath of imports) {
                const dependencyModule = await this.executeModule(importPath, logger);
                dependencies[importPath] = dependencyModule;
            }

            // 创建模块执行环境
            const moduleExports: ModuleExports = {};
            const module = { exports: moduleExports };

            // 创建 require 函数
            const require = (path: string): ModuleExports => {
                if (!dependencies[path]) {
                    throw new Error(`模块 ${path} 未找到`);
                }
                return dependencies[path];
            };

            logger(`主脚本准备执行...\n`);

            try {
                // 创建执行函数 - 添加严格模式
                const executeFunction = new Function(
                    'exports',
                    'require',
                    'module',
                    '__filename',
                    '__dirname',
                    '"use strict";\n' + transformedCode
                );

                // 执行主脚本代码
                executeFunction(module.exports, require, module, './main.ts', '');
            } catch (execError) {
                logger(`主脚本执行错误: ${execError}\n`);
                logger(`错误代码预览:\n${transformedCode.substring(0, 200)}...\n`);
                throw execError;
            }

            return module.exports;
        } catch (error) {
            const errorMsg = error instanceof Error ? error.message : '未知错误';
            logger(`\n主脚本执行失败: ${errorMsg}\n`);
            throw error;
        }
    };

    // 执行 TS 脚本
    executeTsScript = async (tsScript: string, logger: (message: string) => void) => {
        try {
            logger('开始执行 TypeScript 脚本...\n');

            // 保存原始 console.log
            const originalConsoleLog = console.log;

            // 重写 console.log 以捕获输出
            console.log = (...args: any[]) => {
                const logMessage = args.join(' ');
                logger(`console.log: ${logMessage}\n`);
                originalConsoleLog.apply(console, args);
            };

            try {
                // 执行主脚本
                logger('开始执行主脚本...\n');
                const mainModule = await this.executeMainScript(tsScript, logger);

                // 检查 default 是否存在
                const executionResult = 'default' in mainModule ? mainModule.default : '执行完成';

                logger(`\n✅ 执行成功！\n\n执行结果: ${executionResult}\n`);
            } finally {
                // 恢复原始 console.log
                console.log = originalConsoleLog;
            }

        } catch (error) {
            const errorMsg = error instanceof Error ? error.message : '未知错误';
            const errorStack = error instanceof Error ? error.stack : '';

            logger(`\n❌ 执行失败: ${errorMsg}\n\n详细错误:\n${errorStack}\n`);
            console.error('执行错误:', error);
        }
    };


    // 沙盒执行 TypeScript 脚本
    executeTsScriptInSandbox = async (
        tsScript: string,
        logger: (message: string) => void,
        config?: SandboxConfig
    ) => {
        try {
            logger('开始在沙盒环境中执行 TypeScript 脚本...\n');

            // 设置默认配置
            const sandboxConfig: SandboxConfig = {
                timeout: 5000, // 默认5秒超时
                allowedGlobals: ['console', 'Math', 'Date'], // 默认允许的全局对象
                strictMode: true,
                ...config
            };

            // 保存原始 console.log
            const originalConsoleLog = console.log;

            // 重写 console.log 以捕获输出
            console.log = (...args: any[]) => {
                const logMessage = args.join(' ');
                logger(`console.log: ${logMessage}\n`);
                originalConsoleLog.apply(console, args);
            };

            try {
                // 转译主脚本
                const jsCode = this.transpileWithTypescript(tsScript, 'main.ts');
                logger(`主脚本原始 JS 代码:\n${jsCode}\n`);

                // 转换主脚本代码
                const transformedCode = this.transformModuleCode(jsCode);
                logger(`主脚本转换后代码:\n${transformedCode}\n`);

                // 解析主脚本的导入
                const imports = this.parseImports(jsCode);

                // 递归加载依赖模块
                const dependencies: { [key: string]: ModuleExports } = {};
                for (const importPath of imports) {
                    const dependencyModule = await this.executeModule(importPath, logger);
                    dependencies[importPath] = dependencyModule;
                }

                // 创建沙盒环境
                const sandbox = {
                    module: { exports: {} },
                    exports: {},
                    require: (path: string): ModuleExports => {
                        if (!dependencies[path]) {
                            throw new Error(`模块 ${path} 未找到`);
                        }
                        return dependencies[path];
                    },
                    __filename: './main.ts',
                    __dirname: '',
                };

                // 添加允许的全局对象到沙盒环境
                sandboxConfig?.allowedGlobals?.forEach(globalName => {
                    // @ts-ignore
                    sandbox[globalName] = global[globalName];
                });

                // 创建带超时的执行环境
                const executionPromise = new Promise(async (resolve, reject) => {
                    try {
                        // 创建沙盒执行函数
                        const executeFunction = new Function(
                            ...Object.keys(sandbox),
                            sandboxConfig.strictMode ? '"use strict";\n' + transformedCode : transformedCode
                        );

                        // 执行沙盒中的代码
                        executeFunction(...Object.values(sandbox));
                        resolve(sandbox.module.exports);
                    } catch (error) {
                        reject(error);
                    }
                });

                // 设置超时
                const timeoutPromise = new Promise((resolve, reject) => {
                    setTimeout(() => {
                        reject(new Error(`脚本执行超时，已超过 ${sandboxConfig.timeout} 毫秒`));
                    }, sandboxConfig.timeout);
                });

                // 等待执行完成或超时
                const mainModule = await Promise.race([executionPromise, timeoutPromise]);

                // 检查 default 是否存在
                const executionResult = 'default' in (mainModule as any) ? (mainModule as any).default : '执行完成';

                logger(`\n✅ 沙盒执行成功！\n\n执行结果: ${executionResult}\n`);
            } finally {
                // 恢复原始 console.log
                console.log = originalConsoleLog;
            }

        } catch (error) {
            const errorMsg = error instanceof Error ? error.message : '未知错误';
            const errorStack = error instanceof Error ? error.stack : '';

            logger(`\n❌ 沙盒执行失败: ${errorMsg}\n\n详细错误:\n${errorStack}\n`);
            console.error('沙盒执行错误:', error);
        }
    };



    // 代码检查方法
    public validateTsCode = async (tsScript: string): Promise<ValidationResult> => {
        try {
            // 1. TypeScript编译检查
            const tsResult = ts.transpileModule(tsScript, {
                compilerOptions: {
                    target: ts.ScriptTarget.ES2020,
                    module: ts.ModuleKind.ESNext,
                    moduleResolution: ts.ModuleResolutionKind.NodeJs,
                    esModuleInterop: true,
                    skipLibCheck: true,
                    strict: false
                },
                fileName: 'main.ts'
            });

            const tsErrors = (tsResult.diagnostics || [])
                .filter(diagnostic => diagnostic.category === ts.DiagnosticCategory.Error)
                .map(diagnostic => {
                    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
                    const line = diagnostic.file?.getLineAndCharacterOfPosition(diagnostic.start!).line || 0;
                    const column = diagnostic.file?.getLineAndCharacterOfPosition(diagnostic.start!).character || 0;

                    // 判断TypeScript错误是否影响执行
                    // 语法错误（code在1000-1999范围）会影响执行
                    // 类型错误不会影响执行，因为执行前会移除类型注解
                    const isCritical = diagnostic.code !== undefined &&
                        (diagnostic.code >= 1000 && diagnostic.code < 2000);

                    return {
                        message,
                        line: line + 1, // 转换为1-based
                        column: column + 1, // 转换为1-based
                        isCritical
                    };
                });

            // // 创建一个程序来获取诊断信息
            // const program = ts.createProgram(['main.ts'], {
            //     target: ts.ScriptTarget.ES2020,
            //     module: ts.ModuleKind.ESNext,
            //     moduleResolution: ts.ModuleResolutionKind.NodeJs,
            //     esModuleInterop: true,
            //     skipLibCheck: true,
            //     strict: false
            // });
            // // 获取所有诊断信息，包括语法错误
            // const diagnostics = ts.getPreEmitDiagnostics(program);
            // const tsErrors = diagnostics
            //     .filter(diagnostic => diagnostic.category === ts.DiagnosticCategory.Error)
            //     .map(diagnostic => {
            //         const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
            //         const line = diagnostic.file?.getLineAndCharacterOfPosition(diagnostic.start!).line || 0;
            //         const column = diagnostic.file?.getLineAndCharacterOfPosition(diagnostic.start!).character || 0;
            //
            //         // 判断TypeScript错误是否影响执行
            //         // 语法错误（code在1000-1999范围）会影响执行
            //         // 类型错误不会影响执行，因为执行前会移除类型注解
            //         const isCritical = diagnostic.code !== undefined &&
            //             (diagnostic.code >= 1000 && diagnostic.code < 2000);
            //
            //         return {
            //             message,
            //             line: line + 1, // 转换为1-based
            //             column: column + 1, // 转换为1-based
            //             isCritical
            //         };
            //     });


            // 2. 模块路径安全检查 - 新增
            const imports = this.parseImports(tsScript);
            for (const importPath of imports) {
                // 检查导入路径是否在安全路径白名单中
                if (this.safePaths.length > 0 && !this.safePaths.includes(importPath)) {
                    // 查找导入语句在脚本中的行号
                    const lines = tsScript.split('\n');
                    let lineNum = 0;
                    for (let i = 0; i < lines.length; i++) {
                        if (lines[i].includes(`from '${importPath}'`) || lines[i].includes(`from "${importPath}"`)) {
                            lineNum = i + 1; // 转换为1-based
                            break;
                        }
                    }

                    // 添加安全路径错误
                    tsErrors.push({
                        message: `模块路径不安全: ${importPath}`,
                        line: lineNum,
                        column: 1,
                        isCritical: true // 安全路径错误会影响实际运行
                    });
                }
            }

            // 3. ESLint检查
            // 创建ESLint配置
            const eslintConfig = [
                {
                    files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
                    ignores: ['node_modules/**'],
                    languageOptions: {
                        parserOptions: {
                            ecmaVersion: 'latest',
                            sourceType: 'module',
                            ecmaFeatures: {
                                jsx: true,
                                tsx: true
                            }
                        },
                        globals: {
                            browser: true,
                            es2021: true
                        }
                    },
                    rules: {
                        'no-console': 'warn',
                        'no-unused-vars': 'error',
                        'semi': ['error', 'always'],
                        'quotes': ['error', 'single']
                    }
                }
            ];

            const eslintResults = this.eslint.verify(tsScript, eslintConfig, 'main.ts');

            const formattedEslintResults: ESLintResult[] = eslintResults.map((message: any) => {
                // 判断ESLint错误是否影响执行
                let isCritical = false;

                // 解析错误（如"Parsing error: The keyword 'interface' is reserved"）不会影响执行
                // 因为执行前会通过transformModuleCode移除TypeScript特性
                if (message.ruleId === null && message.message.includes('Parsing error')) {
                    isCritical = false;
                }
                // 可能影响执行的错误规则
                else if (message.ruleId && ['no-unreachable', 'no-undef', 'no-constant-condition'].includes(message.ruleId)) {
                    isCritical = true;
                }
                // 其他语法错误可能影响执行
                else if (message.ruleId === null) {
                    isCritical = true;
                }
                // 代码风格错误不会影响执行
                else {
                    isCritical = false;
                }

                return {
                    message: message.message,
                    line: message.line,
                    column: message.column,
                    severity: message.severity === 2 ? 'error' : 'warning',
                    ruleId: message.ruleId || '',
                    isCritical
                };
            });

            // 3. 汇总检查结果
            // const hasErrors = tsErrors.length > 0 || formattedEslintResults.some((item: ESLintResult) => item.severity === 'error');
            const hasErrors = tsErrors.length > 0 || formattedEslintResults.some((item: ESLintResult) => item.isCritical);
            const hasWarnings = formattedEslintResults.some((item: ESLintResult) => item.severity === 'warning');

            let message = '代码检查通过';
            if (hasErrors) {
                message = '代码检查失败，存在错误';
            } else if (hasWarnings) {
                message = '代码检查通过，但存在警告';
            }

            return {
                isValid: !hasErrors,
                message,
                // tsErrors: tsErrors.length > 0 ? tsErrors : undefined,
                // eslintResults: formattedEslintResults.length > 0 ? formattedEslintResults : undefined
                tsErrors: tsErrors.length > 0 ? tsErrors : [],
                eslintResults: formattedEslintResults.length > 0 ? formattedEslintResults : []
            };
        } catch (error) {
            return {
                isValid: false,
                message: `代码检查过程中发生错误: ${error instanceof Error ? error.message : '未知错误'}`
            };
        }
    };


    // 全面的 TypeScript 代码检查方法
    public comprehensiveTsCheck = async (tsScript: string): Promise<ValidationResult> => {
        try {
            const errors: Array<{ message: string; line: number; column: number; isCritical: boolean }> = [];
            const warnings: Array<{ message: string; line: number; column: number }> = [];

            // 1. 严格的语法检查
            const sourceFile = ts.createSourceFile(
                'main.ts',
                tsScript,
                ts.ScriptTarget.ES2020,
                true // 保留语法节点的详细信息
            );

            // 2. 获取完整的 TypeScript 诊断信息（语法 + 语义）
            const program = ts.createProgram(['main.ts'], {
                target: ts.ScriptTarget.ES2020,
                module: ts.ModuleKind.ESNext,
                moduleResolution: ts.ModuleResolutionKind.NodeJs,
                esModuleInterop: true,
                skipLibCheck: true,
                strict: true, // 启用严格模式以捕获更多语义错误
                noImplicitAny: true,
                noUnusedLocals: true,
                noUnusedParameters: true,
                noImplicitReturns: true,
                noFallthroughCasesInSwitch: true,
                lib: ['es2020', 'dom'] // 添加 dom 库以支持 console 等浏览器 API
            }, {
                getSourceFile: (fileName) => fileName === 'main.ts' ? sourceFile : undefined,
                getDefaultLibFileName: (options) => {
                    // 根据目标库返回对应的默认库文件名
                    if (options.lib?.includes('dom')) {
                        return 'lib.dom.d.ts';
                    }
                    return 'lib.es2020.d.ts';
                },
                writeFile: () => {},
                getCurrentDirectory: () => '.',
                getCanonicalFileName: (fileName) => fileName,
                useCaseSensitiveFileNames: () => true,
                getNewLine: () => '\n',
                fileExists: (fileName) => {
                    // 只检查主文件是否存在，其他模块由实际执行环境处理
                    return fileName === 'main.ts' ||
                        fileName === 'lib.es2020.d.ts' ||
                        fileName === 'lib.dom.d.ts';
                },
                readFile: (fileName) => {
                    if (fileName === 'main.ts') {
                        return tsScript;
                    }
                    // 为类型声明文件提供更完整的声明
                    if (fileName === 'lib.dom.d.ts') {
                        // 提供console相关的声明
                        return `declare const console: any;`;
                    }
                    // 返回空的类型声明文件，避免找不到类型定义的错误
                    return 'declare module "*.ts";';
                }
            });

            // 获取所有诊断信息（包括语法、语义和类型错误）
            const allDiagnostics = [
                ...program.getSyntacticDiagnostics(sourceFile),
                ...program.getSemanticDiagnostics(sourceFile),
                ...program.getDeclarationDiagnostics(sourceFile)
            ];

            allDiagnostics.forEach(diagnostic => {
                const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
                const line = diagnostic.file?.getLineAndCharacterOfPosition(diagnostic.start!).line || 0;
                const column = diagnostic.file?.getLineAndCharacterOfPosition(diagnostic.start!).character || 0;

                if (diagnostic.category === ts.DiagnosticCategory.Error) {
                    // 判断是否为关键错误
                    let isCritical = true;

                    // 对于模块路径错误，只有在安全路径检查失败时才视为关键错误
                    // 这里先不将模块路径错误视为关键错误，由后续的安全路径检查处理
                    if (message.includes("Cannot find module") && !message.includes("'console'")) {
                        isCritical = false;
                    }

                    // 将console相关错误设置为非关键错误
                    if (message.includes("Cannot find name 'console'")) {
                        isCritical = false;
                    }

                    if(isCritical){
                        errors.push({
                            message,
                            line: line + 1, // 转换为 1-based
                            column: column + 1, // 转换为 1-based
                            isCritical
                        });
                    }
                } else if (diagnostic.category === ts.DiagnosticCategory.Warning) {
                    warnings.push({
                        message,
                        line: line + 1,
                        column: column + 1
                    });
                }
            });

            // 3. 模块引用检查
            const imports = this.parseImports(tsScript);
            imports.forEach(importPath => {
                // 检查导入路径是否在安全白名单中
                if (this.safePaths.length > 0) {
                    // 检查是否为相对路径
                    const isRelativePath = importPath.startsWith('./') || importPath.startsWith('../');

                    // 如果是相对路径，默认允许（或根据项目结构调整逻辑）
                    // 如果是绝对路径或模块名，检查是否在安全白名单中
                    // if (!isRelativePath && !this.safePaths.includes(importPath)) {
                    if (!this.safePaths.includes(importPath)) {
                        // 查找导入语句在脚本中的行号
                        const lines = tsScript.split('\n');
                        let lineNum = 1;
                        for (let i = 0; i < lines.length; i++) {
                            if (lines[i].includes(`from '${importPath}'`) || lines[i].includes(`from "${importPath}"`)) {
                                lineNum = i + 1;
                                break;
                            }
                        }

                        errors.push({
                            message: `模块路径不安全: ${importPath}`,
                            line: lineNum,
                            column: 1,
                            isCritical: true // 安全路径错误会影响实际运行
                        });
                    }
                }

                // 检查导入的模块是否存在
                // 注意：这里的检查逻辑需要根据项目的实际模块映射表结构调整
                // 如果是相对路径，默认认为存在（或根据实际需求调整）
                const isRelativePath = importPath.startsWith('./') || importPath.startsWith('../');
                // if (!isRelativePath && !this.importMap[importPath] && !this.moduleMap[importPath]) {
                if (!this.importMap[importPath] && !this.moduleMap[importPath]) {
                    // 查找导入语句在脚本中的行号
                    const lines = tsScript.split('\n');
                    let lineNum = 1;
                    for (let i = 0; i < lines.length; i++) {
                        if (lines[i].includes(`from '${importPath}'`) || lines[i].includes(`from "${importPath}"`)) {
                            lineNum = i + 1;
                            break;
                        }
                    }

                    errors.push({
                        message: `模块不存在: ${importPath}`,
                        line: lineNum,
                        column: 1,
                        isCritical: true // 模块不存在会影响实际运行
                    });
                }
            });

            // 4. ESLint 代码质量检查
            const eslintConfig = [
                {
                    files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
                    ignores: ['node_modules/**'],
                    languageOptions: {
                        parserOptions: {
                            ecmaVersion: 'latest',
                            sourceType: 'module',
                            ecmaFeatures: {
                                jsx: true,
                                tsx: true
                            }
                        },
                        globals: {
                            browser: true,
                            es2021: true,
                            console: true, // 显式声明 console 为全局变量
                            window: true,
                            document: true
                        }
                    },
                    rules: {
                        'no-console': 'warn',
                        'no-unused-vars': 'error',
                        'semi': ['error', 'always'],
                        'quotes': ['error', 'single'],
                        'no-unreachable': 'error',
                        'no-undef': 'error',
                        'no-constant-condition': 'error'
                    }
                }
            ];

            const eslintResults = this.eslint.verify(tsScript, eslintConfig, 'main.ts');

            const formattedEslintResults: ESLintResult[] = eslintResults.map((message: any) => {
                // 判断ESLint错误是否影响执行
                let isCritical = false;

                if (message.severity === 2) { // 错误级别
                    // 解析错误不会影响执行，因为执行前会通过transformModuleCode移除TypeScript特性
                    if (message.ruleId === null && message.message.includes('Parsing error')) {
                        isCritical = false;
                    } else if (message.ruleId === 'no-console') {
                        // 控制台输出不影响执行
                        isCritical = false;
                    } else {
                        // 其他错误都视为可能影响执行
                        isCritical = true;
                    }
                } else {
                    // 警告级别不影响执行
                    isCritical = false;
                }

                return {
                    message: message.message,
                    line: message.line,
                    column: message.column,
                    severity: message.severity === 2 ? 'error' : 'warning',
                    ruleId: message.ruleId || '',
                    isCritical
                };
            });

            // 5. 汇总检查结果
            const hasErrors = errors.length > 0 || formattedEslintResults.some(item => item.isCritical);
            const hasWarnings = warnings.length > 0 || formattedEslintResults.some(item => item.severity === 'warning');

            let message = '代码检查通过';
            if (hasErrors) {
                message = `代码检查失败，存在 ${errors.length} 个错误`;
            } else if (hasWarnings) {
                message = `代码检查通过，但存在 ${warnings.length} 个警告`;
            }

            return {
                isValid: !hasErrors,
                message,
                tsErrors: [...errors, ...formattedEslintResults.filter(item => item.isCritical).map(item => ({
                    message: item.message,
                    line: item.line,
                    column: item.column,
                    isCritical: true
                }))],
                eslintResults: formattedEslintResults
            };
        } catch (error) {
            return {
                isValid: false,
                message: `代码检查过程中发生错误: ${error instanceof Error ? error.message : '未知错误'}`
            };
        }
    };


    executeTsScriptByMixScriptNode = async (mixScriptNode: MixScriptNode, logger: (message: string) => void) => {
        if(mixScriptNode.scriptStr){
            await this.executeTsScript(mixScriptNode.scriptStr, logger);
        }
    }

}