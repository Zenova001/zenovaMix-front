import { loginApi } from "@/api/methods/login";
import { Footer } from "@/components";
import localStorage from "@/utils/localStorage";
import {
  DingdingOutlined,
  LeftOutlined,
  LockOutlined,
  MobileOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  LoginForm,
  ProFormCheckbox,
  ProFormText,
} from "@ant-design/pro-components";
import {
  FormattedMessage,
  Helmet,
  SelectLang,
  history,
  useIntl,
  useModel,
} from "@umijs/max";
import { Alert, Button, Tabs, message } from "antd";
import { createStyles } from "antd-style";
import React, { useState } from "react";
import { flushSync } from "react-dom";
import Settings from "../../../config/defaultSettings";
import DingDing from "./orther/DingDing";
const useStyles = createStyles(({ token }) => {
  return {
    action: {
      marginLeft: "8px",
      color: "rgba(0, 0, 0, 0.2)",
      fontSize: "24px",
      verticalAlign: "middle",
      cursor: "pointer",
      transition: "color 0.3s",
      "&:hover": {
        color: token.colorPrimaryActive,
      },
    },
    lang: {
      width: 42,
      height: 42,
      lineHeight: "42px",
      position: "fixed",
      right: 16,
      borderRadius: token.borderRadius,
      ":hover": {
        backgroundColor: token.colorBgTextHover,
      },
    },
    container: {
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      overflow: "auto",
      backgroundImage:
        "url('https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/V-_oS6r-i7wAAAAAAAAAAAAAFl94AQBr')",
      backgroundSize: "100% 100%",
    },
  };
});
const ortherLoginMap: any = {
  dingding: DingDing,
};
const ActionIcons = ({
  setOtherLoginType,
}: {
  setOtherLoginType: (type: string) => void;
}) => {
  const { styles } = useStyles();
  return (
    <>
      <DingdingOutlined
        key="DingdingOutlined"
        className={styles.action}
        onClick={() => setOtherLoginType("dingding")}
      />
    </>
  );
};

const Lang = () => {
  const { styles } = useStyles();

  return (
    <div className={styles.lang} data-lang>
      {SelectLang && <SelectLang />}
    </div>
  );
};

const LoginMessage: React.FC<{
  content: string;
}> = ({ content }) => {
  return (
    <Alert
      style={{
        marginBottom: 24,
      }}
      message={content}
      type="error"
      showIcon
    />
  );
};

const Login: React.FC = () => {
  const [userLoginState, setUserLoginState] = useState<any>({});
  const [type, setType] = useState<string>("account");
  const { initialState, setInitialState } = useModel("@@initialState");
  const { styles } = useStyles();
  const intl = useIntl();
  const [otherLoginType, setOtherLoginType] = useState<string>("");
  const fetchUserInfo = (data: any) => {
    if (data) {
      flushSync(() => {
        setInitialState((s) => ({
          ...s,
          token: data?.data?.accessToken,
          currentUser: data?.data?.systemUser,
        }));
      });
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      // 登录
      const res: any = await loginApi.login({ ...values });
      if (res.code === "200") {
        await localStorage.setValue("token", res?.data?.accessToken);
        await localStorage.setValue("refreshToken", res?.data?.refreshToken);
        await localStorage.setValue("systemRoleTag", res?.data?.systemRoleTag);
        await localStorage.setValue(
          "systemPermissionTag",
          res?.data?.systemPermissionTag
        );
        await localStorage.setValue("userInfo", res?.data?.systemUser);
        const defaultLoginSuccessMessage = intl.formatMessage({
          id: "pages.login.success",
          defaultMessage: "登录成功！",
        });
        fetchUserInfo(res);
        message.success(defaultLoginSuccessMessage);
        const urlParams = new URL(window.location.href).searchParams;
        // window.location.href = urlParams.get("redirect") || "/home/macui";
        history.push(urlParams.get("redirect") || "/home/macui");
        return;
      }
      // 如果失败去设置用户错误信息
      setUserLoginState(res);
    } catch (error) {
      const defaultLoginFailureMessage = intl.formatMessage({
        id: "pages.login.failure",
        defaultMessage: "登录失败，请重试！",
      });
      message.error(defaultLoginFailureMessage);
    }
  };
  const { status, type: loginType } = userLoginState;
  const Component = otherLoginType ? ortherLoginMap[otherLoginType] : null;
  return (
    <div className={styles.container}>
      <Helmet>
        <title>
          {intl.formatMessage({
            id: "menu.login",
            defaultMessage: "登录页",
          })}
          {Settings.title && ` - ${Settings.title}`}
        </title>
      </Helmet>
      <Lang />
      <div
        style={{
          flex: "1",
          padding: "32px 0",
        }}
      >
        <LoginForm
          contentStyle={{
            minWidth: 280,
            maxWidth: "75vw",
          }}
          logo={<img alt="logo" src="./Znova-logo.png" />}
          title="Zenova"
          subTitle={intl.formatMessage({
            id: "pages.layouts.userLayout.title",
          })}
          initialValues={{
            autoLogin: true,
          }}
          actions={[
            <FormattedMessage
              key="loginWith"
              id="pages.login.loginWith"
              defaultMessage="其他登录方式"
            />,
            <ActionIcons key="icons" setOtherLoginType={setOtherLoginType} />,
          ]}
          onFinish={async (values) => {
            await handleSubmit(values as any);
          }}
        >
          {!otherLoginType && (
            <Tabs
              activeKey={type}
              onChange={setType}
              centered
              items={[
                {
                  key: "account",
                  label: intl.formatMessage({
                    id: "pages.login.accountLogin.tab",
                    defaultMessage: "账户密码登录",
                  }),
                },
                {
                  key: "mobile",
                  label: intl.formatMessage({
                    id: "pages.login.phoneLogin.tab",
                    defaultMessage: "手机号登录",
                  }),
                },
              ]}
            />
          )}

          {!otherLoginType && status === "error" && loginType === "account" && (
            <LoginMessage
              content={intl.formatMessage({
                id: "pages.login.accountLogin.errorMessage",
                defaultMessage: "账户或密码错误(admin/ant.design)",
              })}
            />
          )}
          {!otherLoginType && type === "account" && (
            <>
              <ProFormText
                name="loginName"
                initialValue="coco"
                fieldProps={{
                  size: "large",
                  prefix: <UserOutlined />,
                }}
                placeholder={intl.formatMessage({
                  id: "pages.login.loginName.placeholder",
                  defaultMessage: "请输入用户名",
                })}
                rules={[
                  {
                    required: true,
                    message: (
                      <FormattedMessage
                        id="pages.login.loginName.required"
                        defaultMessage="请输入用户名!"
                      />
                    ),
                  },
                ]}
              />
              <ProFormText.Password
                name="password"
                initialValue="123456"
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined />,
                }}
                placeholder={intl.formatMessage({
                  id: "pages.login.password.placeholder",
                  defaultMessage: "请输入密码",
                })}
                rules={[
                  {
                    required: true,
                    message: (
                      <FormattedMessage
                        id="pages.login.password.required"
                        defaultMessage="请输入密码！"
                      />
                    ),
                  },
                ]}
              />
            </>
          )}
          {!otherLoginType && status === "error" && loginType === "mobile" && (
            <LoginMessage content="验证码错误" />
          )}
          {!otherLoginType && type === "mobile" && (
            <>
              <ProFormText
                fieldProps={{
                  size: "large",
                  prefix: <MobileOutlined />,
                }}
                name="mobile"
                placeholder={intl.formatMessage({
                  id: "pages.login.phoneNumber.placeholder",
                  defaultMessage: "手机号",
                })}
                rules={[
                  {
                    required: true,
                    message: (
                      <FormattedMessage
                        id="pages.login.phoneNumber.required"
                        defaultMessage="请输入手机号！"
                      />
                    ),
                  },
                  {
                    pattern: /^1\d{10}$/,
                    message: (
                      <FormattedMessage
                        id="pages.login.phoneNumber.invalid"
                        defaultMessage="手机号格式错误！"
                      />
                    ),
                  },
                ]}
              />
            </>
          )}
          {otherLoginType && (
            <>
              <Component />
              <Button
                variant="link"
                color="default"
                size="small"
                className="text-center mt-2"
                block
                onClick={() => setOtherLoginType("")}
              >
                <LeftOutlined />
                账号密码登录
              </Button>
            </>
          )}
          <div
            style={{
              marginBottom: 24,
            }}
          >
            <ProFormCheckbox noStyle name="autoLogin">
              <FormattedMessage
                id="pages.login.rememberMe"
                defaultMessage="自动登录"
              />
            </ProFormCheckbox>
            <a
              style={{
                float: "right",
              }}
            >
              <FormattedMessage
                id="pages.login.forgotPassword"
                defaultMessage="忘记密码"
              />
            </a>
          </div>
        </LoginForm>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
