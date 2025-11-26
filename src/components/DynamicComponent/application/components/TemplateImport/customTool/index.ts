import { IButtonMenu, IDomEditor } from "@wangeditor/editor";

class MyButtonMenu implements IButtonMenu {
  // TS 语法
  // class MyButtonMenu {                       // JS 语法
  public title: string;
  public tag: string;
  public iconSvg: string;
  private isMenuActive = false;
  constructor() {
    this.title = "插入字段"; // 自定义菜单标题
    this.iconSvg =
      '<svg t="1763450682087" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2707" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200"><path d="M480 736a32 32 0 0 0 32-32V288h192a32 32 0 0 0 0-64H256a32 32 0 0 0 0 64h192v416a32 32 0 0 0 32 32z" p-id="2708"></path><path d="M526.4 898.08H154.88a93.12 93.12 0 0 1-92.96-92.96V154.88a93.12 93.12 0 0 1 92.96-92.96h650.24a93.12 93.12 0 0 1 92.96 92.96V526.4a31.04 31.04 0 1 0 61.92 0V154.88A155.04 155.04 0 0 0 805.12 0H154.88A155.04 155.04 0 0 0 0 154.88v650.24A155.04 155.04 0 0 0 154.88 960H526.4a31.04 31.04 0 1 0 0-61.92z" p-id="2709"></path><path d="M992 800h-128v-128a32 32 0 0 0-64 0v128h-128a32 32 0 0 0 0 64h128v128a32 32 0 0 0 64 0v-128h128a32 32 0 0 0 0-64z" p-id="2710"></path></svg>'; // 可选
    this.tag = "button";
  }

  // 获取菜单执行时的 value ，用不到则返回空 字符串或 false
  getValue(editor: IDomEditor): string | boolean {
    return this.isMenuActive;
  }

  // 菜单是否需要激活（如选中加粗文本，“加粗”菜单会激活），用不到则返回 false
  isActive(editor: IDomEditor): boolean {
    // TS 语法
    return this.isMenuActive;
  }

  // 菜单是否需要禁用（如选中 H1 ，“引用”菜单被禁用），用不到则返回 false
  isDisabled(editor: IDomEditor): boolean {
    // TS 语法
    return false;
  }

  // 点击菜单时触发的函数
  exec(editor: IDomEditor, value: string | boolean | any) {
    this.isMenuActive = !this.isMenuActive;
    if (this.isDisabled(editor)) return;
    editor.emit("insert-field", this.isMenuActive);
    editor.on("insert-field-close", (val) => {
      this.isMenuActive = val;
      editor.emit("insert-field", val);
      editor.updateView();
    });
    // 强制更新菜单状态（关键：确保UI及时刷新）
    editor.updateView();
  }
}
export const fieldMenuConf = {
  key: "insertField",
  factory() {
    return new MyButtonMenu();
  },
};
