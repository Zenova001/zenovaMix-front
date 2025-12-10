import { IApi } from "@umijs/max";
import fs from "fs";
import path from "path";

// 生成 version.json
const generateVersionFile = (outputPath: string, buildVersion: string) => {
  // 确保输出目录存在
  if (!fs.existsSync(outputPath)) fs.mkdirSync(outputPath, { recursive: true });
  // 写入文件
  fs.writeFileSync(
    path.join(outputPath, "version.json"),
    JSON.stringify({ version: buildVersion }, null, 2),
    "utf-8"
  );
};
export default (api: IApi) => {
  // 生成版本号（时间戳）
  const buildVersion = new Date().getTime().toString();

  // 监听「构建完成」事件（Umi 4 核心事件，所有版本兼容）
  api.onBuildComplete(() => {
    // 获取打包输出目录（默认 dist，可通过 api.config.outputPath 获取）
    const outputPath =
      api.config.outputPath || path.join(process.cwd(), "dist");
    generateVersionFile(outputPath, buildVersion);
  });
  api.modifyConfig((memo) => ({
    ...memo,
    define: {
      ...memo.define, // 保留原有 define 配置
      "window.APP_VERSION": buildVersion, // 注入版本号
    },
  }));
};
