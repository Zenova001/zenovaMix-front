
const testMix = (a: number, b: number): number => {
  console.log('testMix', a, b);
  console.log("测试上下文");
  return (a + b)*(a - b);
};

export { testMix}