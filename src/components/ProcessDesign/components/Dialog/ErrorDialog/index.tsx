import MyIcon from "@/components/MyIcon";
import { Modal } from "antd";
import "./index.scss";

const ErrorDialog = (props: any) => {
  let { visible, list, setVisible } = props;
  let closeIcon = <span className="ant-icon-close"></span>;
  let closeModal = () => setVisible(false);
  return (
    <Modal
      title="提示"
      closeIcon={closeIcon}
      open={visible}
      okText="前往修改"
      onOk={closeModal}
      cancelText="我知道了"
      onCancel={closeModal}
    >
      <div className="ant-confirm-body">
        <MyIcon iconName="nova-guanbi" color="#f00" />
        <span className="ant-confirm-title">当前无法发布</span>
        <div className="ant-confirm-content">
          <div>
            <p className="error-modal-desc">以下内容不完善，需进行修改</p>
            <div className="error-modal-list">
              {list.map((item: any, index: number) => {
                return (
                  <div className="error-modal-item" key={index}>
                    <div className="error-modal-item-label">流程设计</div>
                    <div className="error-modal-item-content">
                      {item.name} 未选择{item.type}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
export default ErrorDialog;
