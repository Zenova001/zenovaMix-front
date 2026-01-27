import JSONValidator from "./JSONValidator";

/**
 * PostgreSQL数据类型校验工具
 * 支持IN/NOT IN操作符的特殊验证
 * 支持字符串类型的单引号验证
 */
class PostgresTypeValidator {
    // JSON验证器实例
    private jsonValidator = new JSONValidator();

    // 支持的PostgreSQL数据类型
    private supportedTypes = [
        'boolean', 'int', 'bigint', 'float', 'numeric',
        'text', 'varchar', 'char', 'date', 'time',
        'timestamp', 'json', 'jsonb'
    ];

    // 支持的操作符类型
    private operatorTypes = {
        COMPARISON: 'comparison',
        IN: 'in',
        NOT_IN: 'not_in'
    };

    // 基础类型验证规则
    private baseValidationRules: Record<string, {
        regex: RegExp;
        example: string;
        errorMessage: string;
        quoted: boolean; // 是否需要单引号
    }> = {
        // 布尔类型验证
        boolean: {
            regex: /^(true|false)$/i,
            example: 'true 或 false',
            errorMessage: '布尔类型值必须是 true 或 false',
            quoted: false
        },

        // 整数类型验证
        int: {
            regex: /^[-+]?\d+$/,
            example: '123 或 -456',
            errorMessage: '整数类型值必须是有效的整数',
            quoted: false
        },

        // 长整数类型验证
        bigint: {
            regex: /^[-+]?\d+$/,
            example: '123456789012345',
            errorMessage: '长整数类型值必须是有效的整数',
            quoted: false
        },

        // 浮点数类型验证
        float: {
            regex: /^[-+]?\d+(\.\d+)?([eE][-+]?\d+)?$/,
            example: '123.45 或 -67.89e10',
            errorMessage: '浮点数类型值必须是有效的数字',
            quoted: false
        },

        // 数值类型验证
        numeric: {
            regex: /^[-+]?\d+(\.\d+)?$/,
            example: '123.45 或 -67.89',
            errorMessage: '数值类型值必须是有效的数字',
            quoted: false
        },

        // 文本类型验证
        text: {
            regex: /^.*$/,
            example: '任意文本',
            errorMessage: '文本类型值无效',
            quoted: true
        },

        // 字符变化类型验证
        varchar: {
            regex: /^.*$/,
            example: '任意文本',
            errorMessage: '字符变化类型值无效',
            quoted: true
        },

        // 字符类型验证
        char: {
            regex: /^.*$/,
            example: '任意文本',
            errorMessage: '字符类型值无效',
            quoted: true
        },

        // 日期类型验证 (YYYY-MM-DD)
        date: {
            regex: /^\d{4}-\d{2}-\d{2}$/,
            example: '2023-12-31',
            errorMessage: '日期类型值必须符合 YYYY-MM-DD 格式',
            quoted: true
        },

        // 时间类型验证 (HH:MM:SS)
        time: {
            regex: /^\d{2}:\d{2}:\d{2}(\.\d+)?$/,
            example: '12:34:56 或 12:34:56.123',
            errorMessage: '时间类型值必须符合 HH:MM:SS 格式',
            quoted: true
        },

        // 时间戳类型验证 (YYYY-MM-DD HH:MM:SS)
        timestamp: {
            regex: /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(\.\d+)?$/,
            example: '2023-12-31 12:34:56',
            errorMessage: '时间戳类型值必须符合 YYYY-MM-DD HH:MM:SS 格式',
            quoted: true
        },

        // JSON类型验证
        json: {
            // regex: /^[\s\S]*$/, // 简化验证，实际应使用JSON.parse
            regex: /^.*$/, // 实际使用jsonValidator验证
            example: '{"key": "value"}',
            errorMessage: 'JSON类型值必须是有效的JSON格式',
            quoted: true
        },

        // JSONB类型验证
        jsonb: {
            // regex: /^[\s\S]*$/, // 简化验证，实际应使用JSON.parse
            regex: /^.*$/, // 实际使用jsonValidator验证
            example: '{"key": "value"}',
            errorMessage: 'JSONB类型值必须是有效的JSON格式',
            quoted: true
        }
    };

    // IN/NOT IN 特殊验证规则
    private inValidationRules: Record<string, {
        regex: RegExp;
        example: string;
        errorMessage: string;
    }> = {
        // 布尔类型IN验证
        boolean: {
            regex: /^(true|false)(\s*,\s*(true|false))*$/,
            example: 'true,false 或 false,true',
            errorMessage: '布尔类型IN值必须是true和false的组合，用逗号分隔'
        },

        // 整数类型IN验证
        int: {
            regex: /^[-+]?\d+(\s*,\s*[-+]?\d+)*$/,
            example: '1,2,3 或 -1,-2,-3',
            errorMessage: '整数类型IN值必须是整数的组合，用逗号分隔'
        },

        // 长整数类型IN验证
        bigint: {
            regex: /^[-+]?\d+(\s*,\s*[-+]?\d+)*$/,
            example: '123456789012345,987654321098765',
            errorMessage: '长整数类型IN值必须是整数的组合，用逗号分隔'
        },

        // 浮点数类型IN验证
        float: {
            regex: /^[-+]?\d+(\.\d+)?([eE][-+]?\d+)?(\s*,\s*[-+]?\d+(\.\d+)?([eE][-+]?\d+)?)*$/,
            example: '1.23,4.56 或 -1.23e10,4.56e-5',
            errorMessage: '浮点数类型IN值必须是数字的组合，用逗号分隔'
        },

        // 数值类型IN验证
        numeric: {
            regex: /^[-+]?\d+(\.\d+)?(\s*,\s*[-+]?\d+(\.\d+)?)*$/,
            example: '1.23,4.56 或 -1.23,4.56',
            errorMessage: '数值类型IN值必须是数字的组合，用逗号分隔'
        },

        // 文本类型IN验证
        text: {
            regex: /^'[^']*'(\s*,\s*'[^']*')*$/,
            example: "'a','b','c' 或 'hello','world'",
            errorMessage: '文本类型IN值必须是带单引号的字符串，用逗号分隔'
        },

        // 字符变化类型IN验证
        varchar: {
            regex: /^'[^']*'(\s*,\s*'[^']*')*$/,
            example: "'a','b','c' 或 'hello','world'",
            errorMessage: '字符变化类型IN值必须是带单引号的字符串，用逗号分隔'
        },

        // 字符类型IN验证
        char: {
            regex: /^'[^']*'(\s*,\s*'[^']*')*$/,
            example: "'a','b','c' 或 'x','y','z'",
            errorMessage: '字符类型IN值必须是带单引号的字符串，用逗号分隔'
        },

        // 日期类型IN验证
        date: {
            regex: /^'\d{4}-\d{2}-\d{2}'(\s*,\s*'\d{4}-\d{2}-\d{2}')*$/,
            example: "'2023-01-01','2023-12-31'",
            errorMessage: '日期类型IN值必须是YYYY-MM-DD格式并带单引号，用逗号分隔'
        },

        // 时间类型IN验证
        time: {
            regex: /^'\d{2}:\d{2}:\d{2}(\.\d+)?'(\s*,\s*'\d{2}:\d{2}:\d{2}(\.\d+)?')*$/,
            example: "'12:34:56','09:87:65.432'",
            errorMessage: '时间类型IN值必须是HH:MM:SS格式并带单引号，用逗号分隔'
        },

        // 时间戳类型IN验证
        timestamp: {
            regex: /^'\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(\.\d+)?'(\s*,\s*'\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(\.\d+)?')*$/,
            example: "'2023-01-01 12:34:56','2023-12-31 23:59:59'",
            errorMessage: '时间戳类型IN值必须是YYYY-MM-DD HH:MM:SS格式并带单引号，用逗号分隔'
        },

        // JSON类型IN验证
        json: {
            regex: /^'[\s\S]*?'(\s*,\s*'[\s\S]*?')*$/,
            example: "'{\"a\":1}','{\"b\":2}'",
            errorMessage: 'JSON类型IN值必须是带单引号的JSON字符串，用逗号分隔'
        },

        // JSONB类型IN验证
        jsonb: {
            regex: /^'[\s\S]*?'(\s*,\s*'[\s\S]*?')*$/,
            example: "'{\"a\":1}','{\"b\":2}'",
            errorMessage: 'JSONB类型IN值必须是带单引号的JSON字符串，用逗号分隔'
        }

    };

    /**
     * 获取操作符类型
     * @param operator 操作符
     * @returns 操作符类型
     */
    private getOperatorType(operator: string): string {
        const op = operator.toUpperCase();
        if (op === 'IN') return this.operatorTypes.IN;
        if (op === 'NOT IN') return this.operatorTypes.NOT_IN;
        return this.operatorTypes.COMPARISON;
    }

    /**
     * 验证PostgreSQL类型值
     * @param type PostgreSQL数据类型
     * @param value 要验证的值
     * @param operator 操作符 (可选，默认为=)
     * @returns 验证结果
     */
    validate(type: string, value: string, operator: string = '='): {
        valid: boolean;
        errorMessage?: string;
        example?: string;
        operatorType?: string;
        jsonDetails?: {
            valid: boolean;
            errorMessage?: string;
        };
    } {
        // 规范化类型名称
        const normalizedType = type.toLowerCase().trim();
        const operatorType = this.getOperatorType(operator);

        // 检查类型是否支持
        if (!this.supportedTypes.includes(normalizedType)) {
            return {
                valid: false,
                errorMessage: `不支持的PostgreSQL类型: ${type}，支持的类型: ${this.supportedTypes.join(', ')}`,
                operatorType
            };
        }

        // 获取基础验证规则
        const baseRule = this.baseValidationRules[normalizedType];

        // 处理IN/NOT IN操作符
        if (operatorType === this.operatorTypes.IN || operatorType === this.operatorTypes.NOT_IN) {
            const inRule = this.inValidationRules[normalizedType];

            // 检查是否为空
            if (!value.trim()) {
                return {
                    valid: false,
                    errorMessage: `${type}类型${operator}值不能为空`,
                    example: inRule.example,
                    operatorType
                };
            }

            // 特殊处理JSON和JSONB类型的IN验证
            if (normalizedType === 'json' || normalizedType === 'jsonb') {
                // 分割IN值
                const values = value.split(',').map(v => v.trim());

                // 验证每个JSON值
                for (const val of values) {
                    const jsonResult = this.jsonValidator.validatePostgreSQLJSON(val);
                    if (!jsonResult.valid) {
                        return {
                            valid: false,
                            errorMessage: `${type}类型${operator}中包含无效的JSON值: ${val}`,
                            example: inRule.example,
                            operatorType,
                            jsonDetails: jsonResult
                        };
                    }
                }

                return { valid: true, operatorType };
            }

            // 使用IN验证规则
            if (inRule.regex.test(value)) {
                return { valid: true, operatorType };
            }

            return {
                valid: false,
                errorMessage: `${type}类型${operator}${inRule.errorMessage}`,
                example: inRule.example,
                operatorType
            };
        }

        if (operatorType === '?') {
            if (!value.startsWith("'") || !value.endsWith("'")) {
                return {
                    valid: false,
                    errorMessage: `${type}类型值必须用单引号包裹`,
                    example: baseRule.example,
                    operatorType
                };
            }
        }

        if (operatorType === '?|' || operatorType === '?&') {
            // 根据正则表达式校验形如array['phone', 'email']是否符合要求
            const checkKeyRule = /^array\[\s*'[^']*'(?:\s*,\s*'[^']*')*\s*\]$/i;
            if (!checkKeyRule.test(value)) {
                return {
                    valid: false,
                    errorMessage: `${type}类型${operator}值必须是形如 array['phone', 'email'] 的数组`,
                    example: " array['phone', 'email'] ",
                    operatorType
                };
            }
        }

        if (operatorType === '@>') {
            const jsonResult = this.jsonValidator.validatePostgreSQLJSON(value);

            return {
                valid: jsonResult.valid,
                errorMessage: jsonResult.errorMessage || baseRule.errorMessage,
                example: baseRule.example,
                operatorType,
                jsonDetails: jsonResult
            };
        }

        // 处理普通比较操作符
        // 检查是否为空
        if (!value.trim()) {
            return {
                valid: false,
                errorMessage: `${type}类型值不能为空`,
                example: baseRule.example,
                operatorType
            };
        }

        // // 特殊处理JSON和JSONB类型
        // if (normalizedType === 'json' || normalizedType === 'jsonb') {
        //     try {
        //         // 对于需要引号的类型，先移除引号
        //         let jsonValue = value;
        //         if (baseRule.quoted && jsonValue.startsWith("'") && jsonValue.endsWith("'")) {
        //             jsonValue = jsonValue.slice(1, -1);
        //         }
        //         JSON.parse(jsonValue);
        //
        //         // 检查是否需要引号
        //         if (baseRule.quoted && !value.startsWith("'") && !value.endsWith("'")) {
        //             return {
        //                 valid: false,
        //                 errorMessage: `${type}类型值必须用单引号包裹`,
        //                 example: baseRule.example,
        //                 operatorType
        //             };
        //         }
        //
        //         return { valid: true, operatorType };
        //     } catch (e) {
        //         return {
        //             valid: false,
        //             errorMessage: baseRule.errorMessage,
        //             example: baseRule.example,
        //             operatorType
        //         };
        //     }
        // }

        // 特殊处理JSON和JSONB类型
        if (normalizedType === 'json' || normalizedType === 'jsonb') {
            const jsonResult = this.jsonValidator.validatePostgreSQLJSON(value);

            return {
                valid: jsonResult.valid,
                errorMessage: jsonResult.errorMessage || baseRule.errorMessage,
                example: baseRule.example,
                operatorType,
                jsonDetails: jsonResult
            };
        }

        // 检查是否需要引号
        if (baseRule.quoted) {
            if (!value.startsWith("'") || !value.endsWith("'")) {
                return {
                    valid: false,
                    errorMessage: `${type}类型值必须用单引号包裹`,
                    example: baseRule.example,
                    operatorType
                };
            }

            // 移除引号后验证
            const innerValue = value.slice(1, -1);
            if (baseRule.regex.test(innerValue)) {
                return { valid: true, operatorType };
            }
        } else {
            // 不需要引号的类型直接验证
            if (baseRule.regex.test(value)) {
                return { valid: true, operatorType };
            }
        }

        return {
            valid: false,
            errorMessage: baseRule.errorMessage,
            example: baseRule.example,
            operatorType
        };
    }

    /**
     * 解析PostgreSQL表达式并验证
     * 支持形如: (data->>'age')::int > 30 或 (data->>'name')::text IN ('a','b','c')
     * @param expression PostgreSQL表达式
     * @returns 解析和验证结果
     */
    parseAndValidateExpression(expression: string): {
        valid: boolean;
        errorMessage?: string;
        parsed?: {
            column: string;
            type: string;
            operator: string;
            value: string;
            operatorType: string;
        };
    } {
        // 正则表达式解析PostgreSQL表达式
        const regex = /^\s*\(\s*(\w+->>'\w+')\s*\)::(\w+)\s*([=<>!]+|NOT\s+IN|IN)\s*(.*?)\s*$/i;
        const match = expression.match(regex);

        if (!match) {
            return {
                valid: false,
                errorMessage: '无效的PostgreSQL表达式格式，应为: (column->>\'field\')::type operator value'
            };
        }

        const [, columnPart, type, operator, value] = match;
        const trimmedOperator = operator.trim().toUpperCase();

        // 验证类型
        const typeValidation = this.validate(type, value, trimmedOperator);
        if (!typeValidation.valid) {
            return {
                valid: false,
                errorMessage: `类型验证失败: ${typeValidation.errorMessage}，示例: ${typeValidation.example}`
            };
        }

        return {
            valid: true,
            parsed: {
                column: columnPart,
                type,
                operator: trimmedOperator,
                value,
                operatorType: typeValidation.operatorType!
            }
        };
    }

    /**
     * 获取类型的示例值
     * @param type PostgreSQL数据类型
     * @param operator 操作符 (可选)
     * @returns 示例值
     */
    getExample(type: string, operator: string = '='): string | undefined {
        const normalizedType = type.toLowerCase().trim();
        const operatorType = this.getOperatorType(operator);

        if (operatorType === this.operatorTypes.IN || operatorType === this.operatorTypes.NOT_IN) {
            return this.inValidationRules[normalizedType]?.example;
        }

        return this.baseValidationRules[normalizedType]?.example;
    }

    /**
     * 获取所有支持的类型
     * @returns 支持的类型列表
     */
    getSupportedTypes(): string[] {
        return [...this.supportedTypes];
    }

    /**
     * 批量验证多个条件
     * @param conditions 条件数组
     * @returns 验证结果
     */
    validateConditions(conditions: Array<{
        expression: string;
        type: string;
        value: string;
        operator?: string;
    }>): Array<{
        valid: boolean;
        errorMessage?: string;
        condition: typeof conditions[0];
        operatorType?: string;
    }> {
        return conditions.map(condition => {
            const result = this.validate(
                condition.type,
                condition.value,
                condition.operator || '='
            );
            return {
                ...result,
                condition
            };
        });
    }

    /**
     * 检查值是否需要单引号
     * @param type PostgreSQL数据类型
     * @returns 是否需要单引号
     */
    needsQuotes(type: string): boolean {
        const normalizedType = type.toLowerCase().trim();
        return this.baseValidationRules[normalizedType]?.quoted || false;
    }
}

// // 使用示例
// const validator = new PostgresTypeValidator();
//
// // 验证普通比较
// console.log('=== 普通比较验证 ===');
// const booleanResult = validator.validate('boolean', 'true');
// console.log('布尔类型验证:', booleanResult); // { valid: true }
//
// const intResult = validator.validate('int', '123');
// console.log('整数类型验证:', intResult); // { valid: true }
//
// const stringResult = validator.validate('text', "'John'");
// console.log('字符串类型验证:', stringResult); // { valid: true }
//
// const invalidStringResult = validator.validate('text', 'John');
// console.log('无效字符串验证:', invalidStringResult);
// // { valid: false, errorMessage: '文本类型值必须用单引号包裹', example: '任意文本' }
//
// // 验证IN操作符
// console.log('\n=== IN操作符验证 ===');
// const intInResult = validator.validate('int', '1,2,3', 'IN');
// console.log('整数IN验证:', intInResult); // { valid: true }
//
// const stringInResult = validator.validate('text', "'a','b','c'", 'IN');
// console.log('字符串IN验证:', stringInResult); // { valid: true }
//
// const dateInResult = validator.validate('date', "'2023-01-01','2023-12-31'", 'IN');
// console.log('日期IN验证:', dateInResult); // { valid: true }
//
// const invalidIntInResult = validator.validate('int', '1,2,abc', 'IN');
// console.log('无效整数IN验证:', invalidIntInResult);
// // { valid: false, errorMessage: '整数类型IN值必须是整数的组合，用逗号分隔', example: '1,2,3 或 -1,-2,-3' }
//
// // 验证NOT IN操作符
// console.log('\n=== NOT IN操作符验证 ===');
// const notInResult = validator.validate('varchar', "'x','y','z'", 'NOT IN');
// console.log('字符串NOT IN验证:', notInResult); // { valid: true }
//
// // 解析表达式
// console.log('\n=== 表达式解析 ===');
// const expr1 = validator.parseAndValidateExpression("(data->>'age')::int > 30");
// console.log('普通表达式:', expr1);
// // {
// //   valid: true,
// //   parsed: {
// //     column: "data->>'age'",
// //     type: "int",
// //     operator: ">",
// //     value: "30",
// //     operatorType: "comparison"
// //   }
// // }
//
// const expr2 = validator.parseAndValidateExpression("(data->>'name')::text IN ('John','Jane')");
// console.log('IN表达式:', expr2);
// // {
// //   valid: true,
// //   parsed: {
// //     column: "data->>'name'",
// //     type: "text",
// //     operator: "IN",
// //     value: "('John','Jane')",
// //     operatorType: "in"
// //   }
// // }
//
// // 批量验证
// console.log('\n=== 批量验证 ===');
// const conditions = [
//     { expression: "(data->>'active')::boolean = true", type: 'boolean', value: 'true' },
//     { expression: "(data->>'age')::int > 30", type: 'int', value: 'abc' },
//     { expression: "(data->>'amount')::numeric > 100.50", type: 'numeric', value: '100.50' },
//     { expression: "(data->>'amount')::varchar = '100.50'", type: 'varchar', value: "'100.50'" },
//     { expression: "(data->>'name')::text IN ('a','b','c')", type: 'text', value: "'a','b','c'", operator: 'IN' }
// ];
//
// const batchResult = validator.validateConditions(conditions);
// console.log('批量验证结果:', batchResult);

export default PostgresTypeValidator;