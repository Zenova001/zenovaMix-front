import { useEffect } from "react";

const DingDing = () => {
  const initQrCode = () => {
    window.DTFrameLogin(
      {
        id: "self_defined_element",
        width: 300,
        height: 300,
      },
      {
        redirect_uri: encodeURIComponent(
          "http://183.238.155.227:8805/saas/api/security/auth/dingtalk/authorize"
        ),
        client_id: "dingkrtz4g6fiq1dys3w",
        scope: "openid",
        response_type: "code",
        //   state: '86',
        prompt: "consent",
      },
      (loginResult: any) => {
        const { redirectUrl, authCode, state } = loginResult;
        // 也可以在不跳转页面的情况下，使用code进行授权
      },
      (errorMsg: string) => {
        // 这里一般需要展示登录失败的具体原因,可以使用toast等轻提示
        console.error(`errorMsg of errorCbk: ${errorMsg}`);
      }
    );
  };
  useEffect(() => {
    initQrCode();
  }, []);
  return (
    <div>
      <div className="flex items-center justify-center">
        <div id="self_defined_element" className="w-[300px] h-[300px]"></div>
      </div>
    </div>
  );
};

export default DingDing;
