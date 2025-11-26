import "@wangeditor/editor/dist/css/style.css"; // 引入 css

import fieldApi from "@/api/methods/field";
import ModulePlugin from "@/components/DynamicComponent/components/PC/TemplateImport/customTool/plugins/module";
import MyIcon from "@/components/MyIcon";
import replaceFieldStr from "@/utils/map/fieldMap";
import {
  Boot,
  IDomEditor,
  IEditorConfig,
  IToolbarConfig,
  SlateTransforms,
} from "@wangeditor/editor";
import { Editor, Toolbar } from "@wangeditor/editor-for-react";
import { useEffect, useState } from "react";
import { fieldMenuConf } from "./customTool";
import "./index.less";
Boot.registerMenu(fieldMenuConf);
Boot.registerModule(ModulePlugin);
const MyEditor = (props: any) => {
  // editor 实例
  const [editor, setEditor] = useState<IDomEditor | null>(null); // TS 语法
  // 编辑器内容
  const [html, setHtml] = useState("");
  // 点击 td 时，是否插入字段
  const [showInsertFieldModal, setShowInsertFieldModal] = useState(false);
  const [fieldList, setFieldList] = useState<any[]>([]);
  const [selectedField, setSelectedField] = useState<string>("");
  // 工具栏配置
  const toolbarConfig: Partial<IToolbarConfig> = {
    insertKeys: {
      index: 32, // 插入的位置，基于当前的 toolbarKeys
      keys: ["insertField"],
    },
  };
  // 获取所有字段信息
  const getFieldInfo = async () => {
    const res: any = await fieldApi.getFieldInfo();
    setFieldList(res.data || []);
  };

  // 点击 td 时，插入字段
  const clickHandler = (e: any) => {
    e.stopPropagation();
    if (!e.target.closest("td")) return;
    if (e.button !== 0) return;
    const variableElem = {
      type: "mention",
      varId: selectedField,
      varName: selectedField,
      isNotNull: 0,
      value: replaceFieldStr(selectedField, fieldList),
      children: [{ text: "" }],
    };
    if (editor == null) return;
    editor.restoreSelection();
    editor.insertNode(variableElem);
    // 光标移动一位
    editor.move(1);
  };
  // 右键td
  const rightClickHandler = (e: any) => {
    e.stopPropagation();
    if (e.button === 2) {
      SlateTransforms.removeNodes(editor as IDomEditor, {
        at: editor?.selection as any,
        match: (node: any) => node.type === "text",
        mode: "lowest",
      });
    }
  };
  const handleCreated = (editor: IDomEditor) => {
    setEditor(editor);
    editor.on("insert-field", (val) => {
      setShowInsertFieldModal(val);
      if (!val) {
        setSelectedField("");
        return setShowInsertFieldModal(false);
      }
    });
  };
  // 编辑器配置
  const editorConfig: Partial<IEditorConfig> = {
    placeholder: "请输入内容...",
  };
  // 及时销毁 editor ，重要！
  useEffect(() => {
    getFieldInfo();
    return () => {
      if (editor == null) return;
      editor.destroy();
      setEditor(null);
    };
  }, [editor]);

  useEffect(() => {
    if (!editor) return;
    if (!selectedField) return;
    const editableContainer: any = editor.getEditableContainer();
    editableContainer.removeEventListener("click", clickHandler);
    editableContainer.addEventListener("click", clickHandler);
    editableContainer.addEventListener("mousedown", rightClickHandler);
    return () => {
      editableContainer.removeEventListener("click", clickHandler);
    };
  }, [selectedField]);
  return (
    <>
      <div
        className="w-full h-full border relative"
        onContextMenu={(e) => e.preventDefault()}
      >
        <Toolbar
          editor={editor}
          defaultConfig={toolbarConfig}
          mode="default"
          style={{ borderBottom: "1px solid #ccc" }}
        />
        <Editor
          defaultConfig={editorConfig}
          value={html}
          onCreated={handleCreated}
          onChange={(editor) => {
            setHtml(editor.getHtml());
            props.onChange({
              ...props.componentInfo,
              componentValue: editor.getHtml(),
            });
          }}
          mode="default"
          className={
            showInsertFieldModal
              ? "tdHover editor-container"
              : "editor-container"
          }
        />
        {/* 插入字段弹窗 */}
        {showInsertFieldModal && (
          <div className="absolute top-full right-0 bg-white border rounded-md shadow-md w-72">
            {/* 弹窗标题 */}
            <div className="flex items-center justify-between p-2 border-b">
              <span>插入字段</span>
              <MyIcon
                iconName="nova-guanbi"
                size={12}
                onClick={(e: MouseEvent) => {
                  e.stopPropagation();
                  setShowInsertFieldModal(false);
                  editor?.emit("insert-field-close", false);
                }}
              />
            </div>

            <div className="h-48 overflow-auto">
              {fieldList.map((item) => (
                <div
                  key={item.id}
                  className={`cursor-pointer hover:bg-[#1d8eeb] p-2 w-full  hover:text-white ${
                    selectedField === `$${item.fieldName}#(${item.id})`
                      ? "bg-[#1d8eeb] text-white"
                      : ""
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedField(`$${item.fieldName}#(${item.id})`);
                  }}
                >
                  <span>{item.fieldShowName}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default MyEditor;
