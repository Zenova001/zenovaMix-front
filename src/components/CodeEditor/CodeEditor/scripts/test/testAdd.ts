interface AddFunction {
    (a: number, b: number): number;
}
// TS 脚本（含类型注解）
const testAdd: AddFunction = (a: number, b: number): number => {
    return a + b;
};

// 添加空的export语句，使其成为一个模块
export { testAdd };
