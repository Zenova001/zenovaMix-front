import { message } from "antd"; // umi max 内置antd，可直接用

// 存储当前页面加载时的版本号
let currentVersion = "";

/**
 * 拉取最新版本号
 */
const fetchLatestVersion = async (): Promise<string> => {
  try {
    // 加时间戳避免缓存
    const res = await fetch("/version.json?t=" + Date.now());
    if (!res.ok) throw new Error("版本文件请求失败");
    const data = await res.json();
    return data.version || "";
  } catch (error) {
    console.error("拉取版本号失败：", error);
    return "";
  }
};

/**
 * 初始化版本（页面加载时获取）
 */
export const initVersion = async () => {
  currentVersion = await fetchLatestVersion();
};
let checkTimer: NodeJS.Timeout | null = null;

export const startVersionCheck = (interval = 5 * 60 * 1000) => {
  // 若已有定时器，先清除
  if (checkTimer) clearInterval(checkTimer);

  checkTimer = setInterval(async () => {
    const latestVersion = await fetchLatestVersion();
    if (!latestVersion || latestVersion === currentVersion) return;

    // 版本不一致，提示并刷新
    message.warning("检测到系统版本更新，即将刷新页面...", 3);
    // 延迟3秒刷新，给用户提示时间
    setTimeout(() => {
      window.location.reload(); // 强制刷新，避免缓存
    }, 3000);
  }, interval);
}; // 提供停止检测的方法
export const stopVersionCheck = () => {
  if (checkTimer) {
    clearInterval(checkTimer);
    checkTimer = null;
  }
};
