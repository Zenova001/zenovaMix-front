import localStorage from "@/utils/localStorage";
import { history, Navigate, Outlet } from "@umijs/max";
const Auth = (props: any) => {
  const isLogin = localStorage.getValue("token"); // 判断是否登录
  const { location } = history;
  const searchParams = new URLSearchParams({
    redirect: location.pathname + location.search,
  });
  // 如果没有登录，重定向到 login
  if (!isLogin && location.pathname !== "/login") {
    return <Navigate to={`/login?${searchParams.toString()}`} replace={true} />;
  } else {
    return <Outlet />; // 已登录，渲染子组件
  }
};

export default Auth;
