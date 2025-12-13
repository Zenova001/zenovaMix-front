import {
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  ProCard,
  ProForm,
  ProFormRadio,
  ProFormSwitch,
  ProFormText,
  ProFormUploadDragger,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Divider, Form, message, Select, Tabs } from "antd";
import type { UploadFile, UploadProps } from "antd/es/upload/interface";
import { useState } from "react";
import MacModal from "../../home/macUI/components/Modal";

const { TabPane } = Tabs;
const { Option } = Select;

// 用户信息类型定义
interface UserInfo {
  username: string;
  nickname: string;
  email: string;
  phone: string;
  avatar: string;
  gender: "male" | "female" | "other";
}

// 安全设置类型定义
interface SecuritySettings {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
  bindPhone: boolean;
  bindEmail: boolean;
  twoFactorAuth: boolean;
}
interface NotificationSettings {
  emailNotice: boolean;
  smsNotice: boolean;
  pushNotice: boolean;
  commentNotice: boolean;
  likeNotice: boolean;
  systemNotice: boolean;
}

const Person = () => {
  const { initialState, setInitialState } = useModel("@@initialState");
  // 表单实例
  const [basicForm] = Form.useForm();
  const [securityForm] = Form.useForm();
  const [notificationForm] = Form.useForm();

  // 状态管理
  const [loading, setLoading] = useState<boolean>(false);
  const [avatarList, setAvatarList] = useState<UploadFile[]>([]);

  // 头像上传配置
  const uploadProps: UploadProps = {
    name: "avatar",
    listType: "picture-card",
    fileList: avatarList,
    onChange: ({ fileList }) => setAvatarList(fileList),
    beforeUpload: (file) => {
      const isJpgOrPng =
        file.type === "image/jpeg" || file.type === "image/png";
      if (!isJpgOrPng) {
        message.error("只能上传 JPG/PNG 格式的图片!");
        return false;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error("图片大小不能超过 2MB!");
        return false;
      }
      return true;
    },
    action: "/api/upload/avatar", // 替换为实际的上传接口
  };

  // 保存基础信息
  const handleSaveBasicInfo = async () => {
    try {
      setLoading(true);
      const values = await basicForm.validateFields();
      // 模拟接口请求
      await new Promise((resolve) => setTimeout(resolve, 1000));
      message.success("基础信息保存成功！");
      console.log("保存的基础信息：", values);
    } catch (error) {
      message.error("基础信息保存失败，请检查表单！");
      console.error("保存失败：", error);
    } finally {
      setLoading(false);
    }
  };

  // 保存安全设置
  const handleSaveSecurity = async () => {
    try {
      setLoading(true);
      const values = await securityForm.validateFields();
      // 密码验证逻辑
      if (values.newPassword && values.newPassword !== values.confirmPassword) {
        message.error("两次输入的密码不一致！");
        return;
      }
      // 模拟接口请求
      await new Promise((resolve) => setTimeout(resolve, 1000));
      message.success("安全设置保存成功！");
      console.log("保存的安全设置：", values);
    } catch (error) {
      message.error("安全设置保存失败，请检查表单！");
      console.error("保存失败：", error);
    } finally {
      setLoading(false);
    }
  };

  // 保存通知设置
  const handleSaveNotification = async () => {
    try {
      setLoading(true);
      const values = await notificationForm.validateFields();
      // 模拟接口请求
      await new Promise((resolve) => setTimeout(resolve, 1000));
      message.success("通知设置保存成功！");
      console.log("保存的通知设置：", values);
    } catch (error) {
      message.error("通知设置保存失败，请检查表单！");
      console.error("保存失败：", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MacModal
      title="个人中心"
      tiggerDom={null}
      width={"80%"}
      modalProps={{
        open: initialState?.person,
        closable: false,
        footer: null,
        centered: true,
        maskClosable: false,
        destroyOnHidden: true,
        onCancel: () => setInitialState({ ...initialState, person: false }),
      }}
    >
      <div className="person-content h-[calc(100vh-50px)] overflow-auto">
        <ProCard>
          <ProForm>
            <Divider orientation="left">基础设置</Divider>
            <ProFormUploadDragger
              label="头像设置"
              {...uploadProps}
              width={"md"}
            />
            <ProForm.Group>
              <ProFormText
                name="username"
                initialValue={initialState?.currentUser?.loginName}
                label="用户名"
                rules={[{ required: true, message: "请输入用户名" }]}
                width={"md"}
                disabled
                fieldProps={{
                  prefix: <UserOutlined />,
                }}
              />
              <ProFormText
                name="name"
                initialValue={initialState?.currentUser?.userName}
                label="姓名"
                rules={[{ required: true, message: "请输入姓名" }]}
                fieldProps={{
                  prefix: <UserOutlined />,
                }}
                width={"md"}
              />
            </ProForm.Group>
            <ProForm.Group>
              <ProFormText
                name="email"
                label="邮箱"
                rules={[{ required: true, message: "请输入邮箱" }]}
                initialValue={initialState?.currentUser?.email}
                fieldProps={{
                  prefix: <MailOutlined />,
                }}
                width={"md"}
              />
              <ProFormText
                name="phone"
                label="手机号"
                rules={[{ required: true, message: "请输入手机号" }]}
                initialValue={initialState?.currentUser?.phone}
                fieldProps={{
                  prefix: <PhoneOutlined />,
                }}
                width={"md"}
              />
            </ProForm.Group>
            <ProForm.Group>
              <ProFormRadio.Group
                name="gender"
                label="性别"
                rules={[{ required: true, message: "请选择性别" }]}
                initialValue={initialState?.currentUser?.sex}
                options={[
                  { label: "男", value: "man" },
                  { label: "女", value: "woman" },
                  { label: "其他", value: "other" },
                ]}
                width={"md"}
              />
            </ProForm.Group>
            <Divider orientation="left">账号安全</Divider>
            <ProForm.Group>
              <ProFormText.Password
                name="newPassword"
                label="新密码"
                fieldProps={{
                  prefix: <LockOutlined />,
                }}
                width={"md"}
              />
              <ProFormText.Password
                name="confirmPassword"
                label="确认新密码"
                fieldProps={{
                  prefix: <LockOutlined />,
                }}
                width={"md"}
              />
              <ProForm.Group>
                <ProFormSwitch
                  name="phoneBind"
                  label="手机号绑定"
                  checkedChildren="已绑定"
                  unCheckedChildren="未绑定"
                  width={"md"}
                />
                <ProFormSwitch
                  name="emailBind"
                  label="邮箱绑定"
                  checkedChildren="已绑定"
                  unCheckedChildren="未绑定"
                  width={"md"}
                />
                <ProFormSwitch
                  name="twoStepBind"
                  label="两步验证"
                  checkedChildren="已绑定"
                  unCheckedChildren="未绑定"
                  width={"md"}
                  tooltip="开启后登录需要手机验证码验证，提升账号安全性"
                />
              </ProForm.Group>
            </ProForm.Group>
            <Divider orientation="left">通知设置</Divider>
            <ProForm.Group>
              <ProFormSwitch name="emailNotify" label="邮箱通知" width={"md"} />
              <ProFormSwitch name="smsNotify" label="短信通知" width={"md"} />
            </ProForm.Group>
          </ProForm>
        </ProCard>
      </div>
    </MacModal>
  );
};

export default Person;
