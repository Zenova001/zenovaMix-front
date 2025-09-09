/**
 * 自动导入路由模块
 * 递归读取modules目录下的所有路由配置文件
 */
import { readdirSync, statSync } from "fs";
import { join } from "path";

// 递归读取目录下的所有路由配置文件
const readModulesRecursively = (dir: string): any[] => {
  const results: any[] = [];
  const items = readdirSync(dir);

  items.forEach((item) => {
    const fullPath = join(dir, item);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      // 如果是目录，递归读取
      const subDirResults = readModulesRecursively(fullPath);
      results.push(...subDirResults);
    } else if (item.endsWith(".ts")) {
      // 如果是.ts文件，导入路由配置
      try {
        const modulePath = fullPath
          .replace(/\\/g, "/")
          .replace(/^.*config\/modules\//, "./");

        const module = require(modulePath).default;
        if (module) {
          results.push(module);
        }
      } catch (error) {
        console.error(`Failed to import module ${fullPath}:`, error);
      }
    }
  });

  return results;
};

// 执行递归读取并导出结果
const modules = readModulesRecursively(join(__dirname, "./"));

export default modules;
