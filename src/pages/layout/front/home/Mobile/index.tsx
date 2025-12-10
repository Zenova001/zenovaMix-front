import { Navigate, Outlet, useLocation, useModel } from "@umijs/max";

const Mobile = () => {
  const { initialState } = useModel("@@initialState");
  const { search } = useLocation();
  const appId = new URLSearchParams(search).get("appId");
  return (
    <>
      {initialState?.isMobile ? (
        <Outlet />
      ) : (
        <Navigate to={`/home/macui/app?appId=${appId}`} replace={true} />
      )}
    </>
  );
};
export default Mobile;
