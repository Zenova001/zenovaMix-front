import MyIcon from "@/components/MyIcon";
import { history, useModel, useParams } from "@umijs/max";
import type { ModalProps as AntdModalProps } from "antd";
import { Col, Modal, Row } from "antd";
import React, { memo, useState } from "react";
import "./index.less";
interface ModalProps {
  isMobile?: boolean;
  fullScreen?: boolean;
  setFullScreen?: (fullScreen: boolean) => void;
  title?: string;
  tiggerDom?: React.ReactNode;
  children?: React.ReactNode;
  width?: number | string;
  modalProps?: AntdModalProps;
}
const Header = memo((props: any) => {
  const params = useParams();
  const {
    title,
    fullScreen,
    setFullScreen,
    setVisible,
    modalProps,
    tiggerDom,
  } = props;
  return (
    <div className="px-2 py-1 shadow-md">
      <Row className="">
        <Col span={8}>
          {/* 头部左侧 */}
          <div className="flex items-center gap-4 ">
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() =>
                tiggerDom ? setVisible(false) : modalProps?.onCancel?.()
              }
            >
              <MyIcon iconName="nova-fanhui" />
              <span className=" text-xs">返回</span>
            </div>
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() =>
                tiggerDom && history.push(`/home/${params.uiType}`)
              }
            >
              <MyIcon iconName="nova-shouye" />
              <span className="text-xs">桌面</span>
            </div>
          </div>
        </Col>
        <Col span={8}>
          <p className="text-center text-xs">{title || ""}</p>
        </Col>
        <Col span={8}>
          {/* 头部右侧 */}
          <div className="flex items-center justify-end gap-4">
            <div
              className="md:flex items-center gap-1 cursor-pointer hidden"
              onClick={() =>
                tiggerDom ? setVisible(false) : modalProps?.onCancel?.()
              }
            >
              <MyIcon iconName="nova-zuixiaohua1" size={14} />
            </div>
            <div
              className="md:flex items-center gap-1 cursor-pointer hidden"
              onClick={() => setFullScreen(!fullScreen)}
            >
              {fullScreen ? (
                <MyIcon iconName="nova-zuidahua" size={14} />
              ) : (
                <MyIcon iconName="nova-chuangkouzuidahua" size={14} />
              )}
            </div>
            <div className="flex items-center gap-1 cursor-pointer">
              <MyIcon
                iconName="nova-guanbi"
                size={14}
                onClick={() =>
                  tiggerDom ? setVisible(false) : modalProps?.onCancel?.()
                }
              />
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
});
const MacModal: React.FC<ModalProps> = (props: any) => {
  const { title, children, tiggerDom, width, modalProps } = props;
  const { initialState }: any = useModel("@@initialState") || {};

  const isMobile = initialState?.mobile || {};
  const [fullScreen, setFullScreen] = useState(false);
  const [visible, setVisible] = useState(false);
  // 克隆外部传入的 tiggerDom，添加点击事件（打开 Modal）
  const EnhancedTiggerDom = tiggerDom
    ? React.cloneElement(tiggerDom, {
        // 保留原有的 onClick 事件（若外部已绑定），同时添加打开 Modal 的逻辑
        onClick: (e: React.MouseEvent) => {
          tiggerDom.props.onClick?.(e); // 执行外部传入的原 onClick 事件
          setVisible(true); // 打开 Modal
        },
      })
    : null;
  return (
    <>
      {EnhancedTiggerDom && (
        <Modal
          wrapClassName="zenova-modal"
          title={
            !isMobile && (
              <Header
                title={title}
                fullScreen={fullScreen}
                setFullScreen={setFullScreen}
                visible={visible}
                setVisible={setVisible}
              />
            )
          }
          open={visible}
          centered
          destroyOnHidden={true}
          maskClosable={false}
          footer={null}
          mask={false}
          width={fullScreen ? "100vw" : width}
          styles={
            (fullScreen || isMobile) && {
              content: {
                height: "100vh",
                width: "100%",
                borderRadius: 0,
                maxWidth: "100vw",
              },
              header: {
                borderRadius: 0,
              },
              body: {
                height: "100%",
                borderRadius: 0,
                maxWidth: "100%",
              },
            }
          }
          closable={false}
          onCancel={() => setVisible(false)}
        >
          {children}
        </Modal>
      )}
      <Modal
        wrapClassName="zenova-modal"
        title={
          <Header
            title={title}
            fullScreen={fullScreen}
            setFullScreen={setFullScreen}
            visible={visible}
            setVisible={setVisible}
            modalProps={modalProps}
          />
        }
        width={fullScreen || isMobile ? "100vw" : width}
        styles={
          (fullScreen || isMobile) && {
            content: {
              height: "100vh",
              width: "100%",
              borderRadius: 0,
              maxWidth: "100vw",
            },
            header: {
              borderRadius: 0,
            },
            body: {
              height: "100%",
              borderRadius: 0,
              maxWidth: "100%",
            },
          }
        }
        {...modalProps}
      >
        {children}
      </Modal>
    </>
  );
};
export default MacModal;
