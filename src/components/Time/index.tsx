import dayjs from "dayjs";
import { useEffect, useState } from "react";
import "./index.less";
const time = (props: any) => {
  const today = dayjs();
  const [time, setTime] = useState(today.format(" HH:mm:ss"));
  const [day, setDay] = useState(today.format("M月DD日"));
  const [year, setYear] = useState(today.format("YYYY"));
  const [weekDay, setWeekDay] = useState("");
  const weekDays = [
    "星期",
    "星期一",
    "星期二",
    "星期三",
    "星期四",
    "星期五",
    "星期六",
  ];

  useEffect(() => {
    // 定义更新时间的函数
    const updateTime = () => {
      const now = dayjs();
      setTime(now.format(" HH:mm:ss"));
      setDay(now.format("M月DD日"));
      setYear(now.format("YYYY"));
      setWeekDay(weekDays[now.day()]);
    };

    // 立即执行一次以设置初始值
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => {
      clearInterval(timer);
    };
  }, [time]);
  return (
    <div>
      {props.type === "header" ? (
        <h1 className="text-white flex gap-2 items-center">
          <span className="text-xs">{day}</span>
          <span className="text-xs">{weekDay}</span>
          <span className="text-xs">{time}</span>
        </h1>
      ) : (
        <div>
          <h1 className="text-white text-3xl font-bold text-shadow">{time}</h1>
          <div className="text-white text-sm text-shadow">
            <span className="mr-2 text-xs ">{day}</span>
            <span className="text-xs">{weekDay}</span>
          </div>
        </div>
      )}
    </div>
  );
};
export default time;
