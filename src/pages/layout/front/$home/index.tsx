import { useParams } from "@umijs/max";
import Footer from "../components/footer";
import Header from "../components/header";
import MacUI from "./macUI";
import WindowsUI from "./windowsUI";
const home = (props: any) => {
  const params = useParams();
  return (
    <div className="h-screen flex flex-col bg-[url('https://wallpaperm.cmcm.com/398f4912b45260cca24eb3ec9b37e711.jpg')]">
      <Header />
      <div className="flex-1">
        {params.uiType === "macUi" ? <MacUI /> : <WindowsUI />}
      </div>
      <Footer />
    </div>
  );
};
export default home;
