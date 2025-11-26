import { IModuleConf } from "@wangeditor/editor";
import elemToHtmlConf from "./elem-to-html";
import parseHtmlConf from "./parse-elem-html";
import withMention from "./plugin";
import renderElemConf from "./render-elem";

const ModulePlugin: Partial<IModuleConf> = {
  editorPlugin: withMention,
  renderElems: [renderElemConf],
  elemsToHtml: [elemToHtmlConf],
  parseElemsHtml: [parseHtmlConf],
};

export default ModulePlugin;
