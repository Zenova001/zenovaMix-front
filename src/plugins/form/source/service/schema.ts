import localStorage from "@/utils/localStorage";
import { Engine } from "@designable/core";
import {
  transformToSchema,
  transformToTreeNode,
} from "@designable/formily-transformer";
import { message } from "antd";
export const saveSchema = (designer: Engine) => {
  localStorage.setValue(
    "formily-schema",
    JSON.stringify(transformToSchema(designer.getCurrentTree()))
  );
  message.success("Save Success");
};

export const loadInitialSchema = (designer: Engine) => {
  try {
    designer.setCurrentTree(
      transformToTreeNode(
        JSON.parse(localStorage.getValue("formily-schema" as string))
      )
    );
  } catch {}
};
