import formEmptyLeft from "@/assets/svg/formEmptyLeft/index.svg";
import formEmptyRight from "@/assets/svg/formEmptyRight/index.svg";
const FormEmpty = (props: { className?: string; formDesign?: string }) => {
  const { className, formDesign } = props;
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <div
        className={`animation-empty flex justify-center items-center ${
          formDesign === "phone" ? "flex-col" : ""
        }`}
      >
        <img
          src={formEmptyLeft}
          alt="暂无数据"
          className={formDesign === "phone" ? "w-3/4" : "w-1/2"}
          draggable={false}
        />
        <img
          src={formEmptyRight}
          alt="暂无数据"
          className={formDesign === "phone" ? "w-3/4" : "w-1/2"}
          draggable={false}
        />
      </div>
      <div className="flex flex-col justify-center items-center gap-2">
        <p className=" text-gray-400 select-none">Ctrl+Z 撤销</p>
        <p className=" text-gray-400 select-none">Ctrl+Y 恢复</p>
      </div>
    </div>
  );
};
export default FormEmpty;
