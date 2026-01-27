/**
 * 增强型JSON类型正则表达式验证工具
 * 支持JSON对象和JSON数组的严格格式验证
 */
class JSONValidator {
    /**
     * 验证JSON字符串格式
     * 支持JSON对象和JSON数组
     * @param jsonString JSON字符串
     * @returns 验证结果
     */
    validateJSON(jsonString: string): {
        valid: boolean;
        errorMessage?: string;
        jsonType?: 'object' | 'array' | 'primitive';
    } {
        // 移除前后空格
        const trimmed = jsonString.trim();

        // 检查是否为空
        if (!trimmed) {
            return {
                valid: false,
                errorMessage: 'JSON字符串不能为空'
            };
        }

        // 检查是否是JSON对象
        if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
            return this.validateJSONObject(trimmed);
        }

        // 检查是否是JSON数组
        if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
            return this.validateJSONArray(trimmed);
        }

        // 检查是否是JSON原始值
        if (this.isJSONPrimitive(trimmed)) {
            return {
                valid: true,
                jsonType: 'primitive'
            };
        }

        return {
            valid: false,
            errorMessage: '无效的JSON格式，必须是JSON对象、数组或原始值'
        };
    }

    /**
     * 验证JSON对象格式
     * @param jsonObject JSON对象字符串
     * @returns 验证结果
     */
    private validateJSONObject(jsonObject: string): {
        valid: boolean;
        errorMessage?: string;
        jsonType: 'object';
    } {
        try {
            // 基本的JSON对象正则表达式验证
            const jsonObjectRegex = /^\{\s*(?:"[^"]*"\s*:\s*(?:"(?:\\.|[^"\\])*"|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?|true|false|null)\s*(?:,\s*"[^"]*"\s*:\s*(?:"(?:\\.|[^"\\])*"|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?|true|false|null)\s*)*)?\}$/;

            if (!jsonObjectRegex.test(jsonObject)) {
                return {
                    valid: false,
                    errorMessage: '无效的JSON对象格式',
                    jsonType: 'object'
                };
            }

            // 进一步使用JSON.parse验证
            JSON.parse(jsonObject);

            return {
                valid: true,
                jsonType: 'object'
            };
        } catch (error) {
            return {
                valid: false,
                errorMessage: `JSON解析错误: ${(error as Error).message}`,
                jsonType: 'object'
            };
        }
    }

    /**
     * 验证JSON数组格式
     * @param jsonArray JSON数组字符串
     * @returns 验证结果
     */
    private validateJSONArray(jsonArray: string): {
        valid: boolean;
        errorMessage?: string;
        jsonType: 'array';
    } {
        try {
            // // 基本的JSON数组正则表达式验证
            // const jsonArrayRegex = /^\[\s*((?:"(?:\\.|[^"\\])*"|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?|true|false|null|\{[\s\S]*?\})\s*(?:,\s*((?:"(?:\\.|[^"\\])*"|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?|true|false|null|\{[\s\S]*?\})\s*)*)?\]$/;
            //
            // if (!jsonArrayRegex.test(jsonArray)) {
            //     return {
            //         valid: false,
            //         errorMessage: '无效的JSON数组格式',
            //         jsonType: 'array'
            //     };
            // }
            //
            // // 进一步使用JSON.parse验证
            // JSON.parse(jsonArray);
            //
            // return {
            //     valid: true,
            //     jsonType: 'array'
            // };


            // // 更安全地定义正则表达式，避免深层嵌套和转义问题
            // const validElement = `[(?:"(?:\\\\.|[^"\\\\])*"|](file://E:\reactProject\mix-components\src\index.tsx#L6-L8)` +           // 字符串
            //     `-?\\d+(?:\\.\\d*)?(?:[eE][+-]?\\d+)?|` + // 数字
            // `true|false|null|` +                     // 布尔值与null
            // `\\{[^{}]*(?:\\{[^{}]*\\}[^{}]*)*\\})`;  // 简单对象（非深度嵌套）
            //
            // const elementWithSpaces = `\\s*${validElement}\\s*`;
            // const jsonArrayRegex = new RegExp(
            //     `^\\[(${elementWithSpaces}(?:,${elementWithSpaces})*)?\\]$`
            // );
            //
            // if (!jsonArrayRegex.test(jsonArray)) {
            //     return {
            //         valid: false,
            //         errorMessage: '无效的JSON数组格式',
            //         jsonType: 'array'
            //     };
            // }
            //
            // // 进一步使用 JSON.parse 验证
            // JSON.parse(jsonArray);
            //
            // return {
            //     valid: true,
            //     jsonType: 'array'
            // };


            // 简化正则：只校验数组基础格式，核心交给JSON.parse
            const jsonArrayRegex = /^\[\s*.*?\s*\]$/s;
            if (!jsonArrayRegex.test(jsonArray)) {
                return { valid: false, errorMessage: "无效的JSON数组格式", jsonType: "array" };
            }
            JSON.parse(jsonArray);
            return { valid: true, jsonType: "array" };
        } catch (error) {
            return {
                valid: false,
                errorMessage: `JSON解析错误: ${(error as Error).message}`,
                jsonType: 'array'
            };
        }
    }

    /**
     * 检查是否是JSON原始值
     * @param value 值字符串
     * @returns 是否是JSON原始值
     */
    private isJSONPrimitive(value: string): boolean {
        // JSON原始值包括：字符串、数字、布尔值、null
        const primitiveRegex = /^(?:(?:"(?:\\.|[^"\\])*")|(?:-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?))|true|false|null$/;
        return primitiveRegex.test(value);
    }

    /**
     * 验证PostgreSQL中的JSON值（带单引号）
     * @param pgJSON PostgreSQL中的JSON值
     * @returns 验证结果
     */
    validatePostgreSQLJSON(pgJSON: string): {
        valid: boolean;
        errorMessage?: string;
        jsonType?: 'object' | 'array' | 'primitive';
    } {
        // 检查是否用单引号包裹
        if (!pgJSON.startsWith("'") || !pgJSON.endsWith("'")) {
            return {
                valid: false,
                errorMessage: 'PostgreSQL中的JSON值必须用单引号包裹'
            };
        }

        // 提取内部JSON字符串
        const jsonString = pgJSON.slice(1, -1);

        // 验证JSON格式
        return this.validateJSON(jsonString);
    }

    /**
     * 验证PostgreSQL中的JSON数组值（IN操作符）
     * @param pgJSONArray PostgreSQL中的JSON数组值
     * @returns 验证结果
     */
    validatePostgreSQLJSONArray(pgJSONArray: string): {
        valid: boolean;
        errorMessage?: string;
    } {
        // 检查是否用单引号包裹
        if (!pgJSONArray.startsWith("'") || !pgJSONArray.endsWith("'")) {
            return {
                valid: false,
                errorMessage: 'PostgreSQL中的JSON数组值必须用单引号包裹'
            };
        }

        // 提取内部JSON数组字符串
        const jsonArrayString = pgJSONArray.slice(1, -1);

        // 验证JSON数组格式
        const result = this.validateJSON(jsonArrayString);

        if (!result.valid) {
            return result;
        }

        // 确保是JSON数组
        if (result.jsonType !== 'array') {
            return {
                valid: false,
                errorMessage: '值必须是JSON数组格式'
            };
        }

        return {
            valid: true
        };
    }

    /**
     * 获取JSON验证的示例
     * @param type JSON类型
     * @returns 示例字符串
     */
    getJSONExamples(): Record<string, string> {
        return {
            object: "'{\"name\": \"John\", \"age\": 30, \"active\": true}'",
            array: "'[\"reading\", \"sports\", \"music\"]'",
            primitive_string: "'\"Hello World\"'",
            primitive_number: "'123.45'",
            primitive_boolean: "'true'",
            primitive_null: "'null'"
        };
    }
}

// // 使用示例
// const jsonValidator = new JSONValidator();
//
// // 验证JSON对象
// console.log('=== 验证JSON对象 ===');
// const validObject = jsonValidator.validatePostgreSQLJSON("'{\"name\": \"John\", \"age\": 30}'");
// console.log('有效JSON对象:', validObject);
// // { valid: true, jsonType: 'object' }
//
// const invalidObject = jsonValidator.validatePostgreSQLJSON("'{name: \"John\", age: 30}'");
// console.log('无效JSON对象:', invalidObject);
// // { valid: false, errorMessage: 'JSON解析错误: Unexpected token n in JSON at position 1', jsonType: 'object' }
//
// // 验证JSON数组
// console.log('\n=== 验证JSON数组 ===');
// const validArray = jsonValidator.validatePostgreSQLJSON("'[\"reading\", \"sports\"]'");
// console.log('有效JSON数组:', validArray);
// // { valid: true, jsonType: 'array' }
//
// const invalidArray = jsonValidator.validatePostgreSQLJSON("'[reading, sports]'");
// console.log('无效JSON数组:', invalidArray);
// // { valid: false, errorMessage: 'JSON解析错误: Unexpected token r in JSON at position 1', jsonType: 'array' }
//
// // 验证JSON原始值
// console.log('\n=== 验证JSON原始值 ===');
// const validString = jsonValidator.validatePostgreSQLJSON("'\"Hello World\"'");
// console.log('有效JSON字符串:', validString);
// // { valid: true, jsonType: 'primitive' }
//
// const validNumber = jsonValidator.validatePostgreSQLJSON("'123.45'");
// console.log('有效JSON数字:', validNumber);
// // { valid: true, jsonType: 'primitive' }
//
// const validBoolean = jsonValidator.validatePostgreSQLJSON("'true'");
// console.log('有效JSON布尔值:', validBoolean);
// // { valid: true, jsonType: 'primitive' }
//
// // 验证PostgreSQL中的JSON数组（IN操作符）
// console.log('\n=== 验证PostgreSQL JSON数组（IN操作符） ===');
// const validPGArray = jsonValidator.validatePostgreSQLJSONArray("'[\"a\", \"b\", \"c\"]'");
// console.log('有效JSON数组:', validPGArray);
// // { valid: true }
//
// const invalidPGArray = jsonValidator.validatePostgreSQLJSONArray("'[\"a\", b, \"c\"]'");
// console.log('无效JSON数组:', invalidPGArray);
// // { valid: false, errorMessage: 'JSON解析错误: Unexpected token b in JSON at position 5' }
//
// // 获取示例
// console.log('\n=== JSON示例 ===');
// console.log(jsonValidator.getJSONExamples());
// // {
// //   object: "'{\"name\": \"John\", \"age\": 30, \"active\": true}'",
// //   array: "'[\"reading\", \"sports\", \"music\"]'",
// //   primitive_string: "'\"Hello World\"'",
// //   primitive_number: "'123.45'",
// //   primitive_boolean: "'true'",
// //   primitive_null: "'null'"
// // }

export default JSONValidator;