import MyIcon from "@/components/MyIcon";

const Dashboard = ({ component }: any) => {
  return (
    <div className="bg-white p-5 rounded-[20px] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] hover:shadow-md transition-all cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm bg-[${component?.componentSetting?.bg}]`}
        >
          <MyIcon
            iconName={component?.componentSetting?.icon}
            color={component?.componentSetting?.color}
            size={26}
          />
        </div>
        <span
          className={`text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-50 text-slate-500`}
        >
          {component?.componentSetting?.trend}
        </span>
      </div>
      <div>
        <p className="text-xs font-medium text-slate-400 mb-1">
          {component?.componentSetting?.title}
        </p>
        <h3
          className={`text-2xl font-bold text-[${component?.componentSetting?.color}] tracking-tight`}
        >
          {component?.componentSetting?.prefix}
          {component?.componentSetting?.data?.value}
        </h3>
      </div>
    </div>
  );
};
export default Dashboard;
