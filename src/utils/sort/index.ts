import pinyin from "pinyin";

interface GroupItem {
  group: string;
  items: any[];
}

/**
 * 按姓的首字母分组（支持中文、英文、数字）
 */
function groupBySurnameFirstLetter(list: any[], key = "name"): GroupItem[] {
  // 初始化 A-Z 分组
  const groups: GroupItem[] = Array.from({ length: 26 }, (_, i) => ({
    group: String.fromCharCode(65 + i),
    items: [],
  }));

  // 获取姓的首字母
  function getFirstLetter(name: string): string {
    if (!name) return "#";
    const firstChar = name.trim()[0];

    // 英文
    if (/[A-Za-z]/.test(firstChar)) {
      return firstChar.toUpperCase();
    }

    // 中文 → 转拼音
    const py = pinyin(firstChar, {
      style: pinyin.STYLE_FIRST_LETTER, // 只取首字母
      heteronym: false, // 不考虑多音字
    })[0][0];

    if (/[A-Za-z]/.test(py)) {
      return py.toUpperCase();
    }

    return "#"; // 其他字符
  }

  // 分组
  for (const item of list) {
    const letter = getFirstLetter(item[key] || "");
    const group = groups.find((g) => g.group === letter);
    if (group) {
      group.items.push(item);
    }
  }

  return groups;
}

export { groupBySurnameFirstLetter };
