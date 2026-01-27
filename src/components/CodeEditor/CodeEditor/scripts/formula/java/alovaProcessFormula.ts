import { fileAlovaInstance } from "@/api";
import { ContextSource } from "../../common/base";

const TEST_DATA = {
  code: "200",
  message: "执行成功",
  data: [
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
    {
      language: "java",
      scope: ["CoBaseInstance"],
      icon: "",
      key: "co2bi_id",
      label: "对象实例ID",
      displayLabel: "对象实例ID",
      type: "variable",
      info: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      detail: "这是由自定义对象（定板）映射到具体对象实例的对象实例ID",
      apply: "$fk#{ co2bi_id }",
      helpInfo:
        '/***Cm-Markdown-START***/\n/***Cm-Markdown-Title#测试只读代码块-代码前缀***/\n# 代表意义的Markdown示例\n\n## 强调文本\n\n&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。\n\n## 引用\n\n> 这是一个引用，可以用于强调重要观点或引用他人的话。\n\n## 代码块\n\n这是一段行内代码：`print("Hello, world!")`。\n\n```python\n# 这是一个代码块示例\ndef hello_world():\n    print("Hello, world!")\n\n```\n\n/***Cm-Markdown-END***/\n',
    },
  ],
  timestamp: 1765615703556,
};

export async function getContextFormulas(contextSourceList: ContextSource[]) {
  try {
    // 确保contextSourceList是有效的数组
    console.log("发送的请求数据:", contextSourceList);

    // 使用正确的相对路径
    const response = await fileAlovaInstance.Post(
      "/api/starter/test/getContextFormulas",
      contextSourceList,
      {
        // 显式指定请求配置
        headers: {
          "Content-Type": "application/json;charset=UTF-8",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJLbmlnaHQiLCJ1c2VybmFtZSI6IktuaWdodCIsInRlbmFudElkIjoxMjM0NTY3OCwiaWF0IjoxNzY1Mzc2MTA1LCJleHAiOjE3NjU5ODA5MDV9.Voixk2WjvKymHrLK2MWnoSidQygDJzOvXVsnzKNMQf8",
          tenantId: "12345678",
        },
      }
    );

    console.log("API响应:", response);
    return response;
  } catch (error) {
    console.error("获取公式失败:", error);

    // 处理错误
    if (error instanceof Error) {
      throw new Error(`获取公式失败: ${error.message}`);
    }

    throw error;
  }

  // return Promise.resolve(TEST_DATA);
}

// 实现参考代码中的API调用
export async function testGetContextFormulas() {
  try {
    const response = await fileAlovaInstance.Post(
      "/starter/test/getContextFormulas",
      [],
      {
        headers: {
          tenantId: "12345678",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJLbmlnaHQiLCJ1c2VybmFtZSI6IktuaWdodCIsInRlbmFudElkIjoxMjM0NTY3OCwiaWF0IjoxNzY1Mzc2MTA1LCJleHAiOjE3NjU5ODA5MDV9.Voixk2WjvKymHrLK2MWnoSidQygDJzOvXVsnzKNMQf8",
          "Content-Type": "application/json",
        },
      }
    );

    console.log("API响应:", response);
    return response;
  } catch (error) {
    console.error("API请求失败:", error);
    throw error;
  }
}
