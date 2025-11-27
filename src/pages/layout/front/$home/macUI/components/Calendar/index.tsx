import { Calendar, Space } from "antd";
import { Lunar } from "lunar-typescript";
import "./index.less";
const calendar = () => {
  return (
    <div className="calendar-box">
      <Calendar
        fullscreen={false}
        className="bg-[#000] bg-opacity-30 "
        headerRender={({ value, type, onChange, onTypeChange }) => {
          const year = value.year();
          const month = value.month();
          const date = value.date();
          return (
            <div className="p-2">
              <p className="text-lg text-white">{`${year}年${
                month + 1
              }月${date}日`}</p>
              <Space>
                <p className="text-sm text-gray-300">
                  {Lunar.fromDate(value.toDate()).getYearInGanZhi()}
                  {Lunar.fromDate(value.toDate()).getYearShengXiao()}年
                </p>
                <p className="text-sm text-gray-300">
                  {Lunar.fromDate(value.toDate()).getDayInChinese()}
                </p>
              </Space>
            </div>
          );
        }}
      />
    </div>
  );
};
export default calendar;
