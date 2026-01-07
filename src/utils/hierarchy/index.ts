export const convertToTree = (data: any) => {
  // 1. 创建id到节点的映射表，方便快速查找
  const nodeMap: any = {};
  // 2. 初始化每个节点的childHierarchy为空数组
  data.forEach((item: any) => {
    item.children = item.children || [];
    nodeMap[item.id] = item;
  });
  const tree: any = [];
  // 3. 遍历每个节点，建立父子关系
  data.forEach((item: any) => {
    const parentId = item.previousHierarchyId;
    const parentNode = nodeMap[parentId];
    // 判断是否是根节点：父节点不存在 或 父节点id等于自身id
    if (!parentNode || parentId === item.id) {
      tree.push(item);
    } else {
      parentNode.children?.push(item);
    }
  });

  return tree;
};
