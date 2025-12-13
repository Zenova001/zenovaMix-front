import {
  ProForm,
  ProFormRadio,
  ProFormUploadDragger,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import MacModal from "../../home/macUI/components/Modal";

const FrontSetting = () => {
  const { initialState, setInitialState } = useModel("@@initialState");
  return (
    <MacModal
      title="系统设置"
      tiggerDom={null}
      width={"60%"}
      modalProps={{
        open: initialState?.FrontSetting,
        closable: false,
        footer: null,
        centered: true,
        maskClosable: false,
        destroyOnHidden: true,
        onCancel: () =>
          setInitialState({ ...initialState, FrontSetting: false }),
      }}
    >
      <div className="p-4">
        <ProForm submitter={false}>
          <ProForm.Group>
            <ProFormRadio.Group
              name="theme"
              label="主题"
              options={[
                { label: "默认主题", value: "light" },
                { label: "暗黑主题", value: "realDark" },
              ]}
              fieldProps={{
                onChange: (e) => {
                  setInitialState({
                    ...initialState,
                    settings: {
                      ...initialState?.settings,
                      navTheme: e.target.value,
                    },
                  });
                },
                defaultValue: initialState?.settings?.navTheme,
              }}
            />
            <ProFormRadio.Group
              name="lang"
              label="语言"
              options={[
                { label: "中文", value: "zh-CN" },
                { label: "英文", value: "en-US" },
              ]}
              fieldProps={{
                onChange: (e) => {
                  setInitialState({
                    ...initialState,
                    FrontSettings: {
                      ...initialState?.FrontSettings,
                      lang: e.target.value,
                    },
                  });
                },
                defaultValue: initialState?.FrontSettings?.lang,
              }}
            />
          </ProForm.Group>
          <ProFormUploadDragger
            label="上传背景图片"
            name="bgImg"
            action="upload.do"
          />
        </ProForm>
      </div>
    </MacModal>
  );
};

export default FrontSetting;
