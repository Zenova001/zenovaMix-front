import { IDomEditor, IEditorConfig } from "@wangeditor/editor";
import { Editor } from "@wangeditor/editor-for-react";
import "@wangeditor/editor/dist/css/style.css"; // 引入 css
import { useEffect, useState } from "react";
import "./index.less";
const MyEditorApplication = (props: any) => {
  const { componentValue } = props;
  // editor 实例
  const [editor, setEditor] = useState<IDomEditor | null>(null); // TS 语法
  // 编辑器内容
  const [html, setHtml] = useState(componentValue || "");
  const handleCreated = (editor: IDomEditor) => {
    setEditor(editor);
  };
  // 编辑器配置
  const editorConfig: Partial<IEditorConfig> = {
    placeholder: "请输入内容...",
    readOnly: true,
  };
  // 及时销毁 editor ，重要！
  useEffect(() => {
    // getFieldInfo();
    return () => {
      if (editor == null) return;
      editor.destroy();
      setEditor(null);
    };
  }, [editor]);

  return (
    <>
      <div
        className="w-full h-full border"
        onContextMenu={(e) => e.preventDefault()}
      >
        <Editor
          defaultConfig={editorConfig}
          value={html}
          onCreated={handleCreated}
          onChange={(editor) => {
            setHtml(editor.getHtml());
          }}
          mode="default"
        />
      </div>
    </>
  );
};

export default MyEditorApplication;
