import { IoIosArrowBack, IoIosArrowDown } from "react-icons/io";
import { useState } from "react";

interface AttendanceCalendarProps {
  onBack: () => void;
  employeeName: string;
  role: string;
  profile: string;
}

const AttendanceCalendar: React.FC<AttendanceCalendarProps> = ({
  onBack,
  employeeName,
  role,
  profile,
}) => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [showMonthPicker, setShowMonthPicker] = useState<boolean>(false);

  const [year, setYear] = useState<number>(new Date().getFullYear());
  const month = currentDate.getMonth();
  const totalDays = new Date(year, month + 1, 0).getDate();

  let firstDay = new Date(year, month, 1).getDay();
  firstDay = firstDay === 0 ? 6 : firstDay - 1;

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const daysMobile = ["S", "M", "T", "W", "T", "F", "S"];

  const attendanceData: { [key: number]: string } = {
    1: "Present",
    2: "Present",
    3: "On Leave",
    5: "Present",
    6: "Present",
    7: "Present",
    8: "Present",
    9: "Present",
    10: "Present",
    12: "Present",
    13: "Present",
    14: "Half Day",
    15: "Present",
    16: "Present",
    17: "Half Day",
    19: "Present",
    20: "Present",
    21: "Present",
    22: "On Leave",
    23: "Present",
    24: "Present",
    26: "Half Day",
    27: "Present",
    28: "Present",
    29: "Present",
    30: "Half Day",
    31: "On Leave",
  };

  const getStatusStyle = (status: string) => {
    if (status === "Present")
      return "bg-[#43DF65] text-white text-[8px] sm:text-xs w-full text-center flex items-center justify-center whitespace-nowrap";
    if (status === "Half Day")
      return "bg-[#7EC6EA] text-white text-[8px] sm:text-xs w-full text-center flex items-center justify-center whitespace-nowrap";
    if (status === "On Leave")
      return "bg-[#FF5959] text-white text-[8px] sm:text-xs w-full text-center flex items-center justify-center whitespace-nowrap";
    return "";
  };

  const getDotColor = (status: string) => {
    if (status === "Present") return "bg-[#43DF65]";
    if (status === "Half Day") return "bg-[#7EC6EA]";
    if (status === "On Leave") return "bg-[#FF5959]";
    return "";
  };

  const totalBoxes = firstDay + totalDays;
  const remainingDays = (7 - (totalBoxes % 7)) % 7;

  return (
    <>
      {/*  MOBILE VIEW  */}
      <div className="sm:hidden min-h-screen flex justify-center">
        <div className="w-full max-w-sm  min-h-screen ">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <button onClick={onBack}>
              <IoIosArrowBack size={34} />
            </button>

            <div className="flex items-center gap-2">
              <img src={profile} className="w-16 h-16 rounded-full" />
              <div>
                <h2 className="text-base text-[#000000] font-semibold">
                  {employeeName}
                </h2>
                <p className="text-base text-[#999999] italic">{role}</p>
              </div>
            </div>
          </div>

          {/* Date + Month Row */}
          <div className="flex items-center justify-between mb-6">
            {/* LEFT - Date Box */}
            <div className="bg-white rounded-xl border text-center px-1 py-1">
              <p className="text-base font-semibold bg-[#F0F0F0] px-4 py-0.5 rounded-lg">
                {currentDate.getDate()}
              </p>
              <p className="text-[14px] text-[#808080] font-bold mt-1">
                {currentDate
                  .toLocaleString("default", { month: "short" })
                  .toUpperCase()}
              </p>
            </div>

            {/* RIGHT - Month */}
            <div className="flex flex-col relative">
              <div
                className="flex items-center justify-end text-[#252525] w-full cursor-pointer"
                onClick={() => setShowMonthPicker(!showMonthPicker)}
              >
                <p className="text-[#252525] font-bold text-base">
                  {currentDate.toLocaleString("default", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <IoIosArrowDown size={20} className="font-bold" />
              </div>

              {/* Date Range */}
              <div className="text-sm text-[#828282]">
                {showMonthPicker && (
                  <div className="absolute right-0 mt-2 w-[200px] bg-white rounded-2xl shadow-2xl p-6 z-50">
                    {/* Year Header */}
                    <div className="flex items-center justify-between mb-2">
                      <button
                        onClick={() => setYear((prev: number) => prev - 1)}
                        className="text-lg text-[#444444]"
                      >
                        ❮
                        </button>
                        <p className="font-semibold text-lg text-[#000000]">
                          {year}
                        </p>
                      

                      <button
                        onClick={() => setYear((prev: number) => prev + 1)}
                        className="text-lg text-[#444444]"
                      >
                        ❯
                      </button>
                    </div>

                    {/* Months Grid */}
                    <div className="grid grid-cols-3 gap-3 text-[#444444]">
                      {[
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "Sep",
                        "Oct",
                        "Nov",
                        "Dec",
                      ].map((month, index) => (
                        <button
                          key={month}
                          onClick={() => {
                            const newDate = new Date(currentDate);
                            newDate.setMonth(index);
                            newDate.setFullYear(year);
                            setCurrentDate(newDate);
                            setShowMonthPicker(false);
                          }}
                          className="py-0.5 rounded-xl text-sm font-medium hover:bg-black"
                        >
                          {month}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                1 {currentDate.toLocaleString("default", { month: "short" })}{" "}
                {year}
                {" - "}
                {totalDays}{" "}
                {currentDate.toLocaleString("default", { month: "short" })}{" "}
                {year}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex gap-4 text-xs mb-8">
            <div className="flex items-center gap-1 text-[#FF5959]">
              <span className="w-3 h-3 rounded-full bg-[#FF5959]"></span>
              On Leave
            </div>
            <div className="flex items-center gap-1 text-[#43DF65]">
              <span className="w-3 h-3 rounded-full bg-[#43DF65]"></span>
              Present
            </div>
            <div className="flex items-center gap-1 text-[#7EC6EA]">
              <span className="w-3 h-3 rounded-full bg-[#7EC6EA]"></span>
              Half Day
            </div>
          </div>

          {/* Calendar */}
          <div className="border rounded-2xl shadow-sm overflow-hidden">
            <div className="grid grid-cols-7 text-xs text-gray-500 text-center border-b py-2">
              {daysMobile.map((day, i) => (
                <div key={i}>{day}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 text-center text-sm">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={i} className="pb-12 border"></div>
              ))}

              {Array.from({ length: totalDays }, (_, i) => {
                const date = i + 1;
                const status = attendanceData[date];

                return (
                  <div
                    key={date}
                    className="border text-[#252525] text-xs pt-2 pb-12 relative"
                  >
                    {date}
                    {status && (
                      <span
                        className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full ${getDotColor(
                          status,
                        )}`}
                      ></span>
                    )}
                  </div>
                );
              })}
              {/* Empty after 31 */}
              {Array.from({ length: remainingDays }).map((_, i) => (
                <div key={`end-${i}`} className="pb-12"></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/*Desktop*/}

      <div className="hidden sm:block bg-[#FFFFFF] min-h-screen max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between py-6">
          {/* Back + Employee */}
          <div className="flex items-center gap-4 px-6">
            <button onClick={onBack}>
              <IoIosArrowBack size={48} />
            </button>

            <div className="flex gap-3 items-center">
              <img src={profile} className="sm:w-16 sm:h-16 rounded-full" />
              <div>
                <h2 className="sm:text-2xl text-[#000000] font-semibold">
                  {employeeName}
                </h2>
                <p className="text-[#999999] text-[10px] sm:text-lg italic">
                  {role}
                </p>
              </div>
            </div>
          </div>

          {/* Month Header */}
          <div className="flex items-center gap-4 px-4 sm:px-8">
            {/* Date Box */}
            <div className="bg-[#FFFFFF] rounded-xl px-0.5 py-0.5 border text-center">
              <p className="text-sm bg-[#F0F0F0] px-8 py-1.5 font-semibold rounded-lg">
                {currentDate.getDate()}
              </p>
              <p className="text-xs text-[#808080] font-bold mt-2">
                {currentDate
                  .toLocaleString("default", { month: "short" })
                  .toUpperCase()}
              </p>
            </div>

            {/* Month Text */}
            <div className="relative">
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setShowMonthPicker(!showMonthPicker)}
              >
                <p className="text-xl font-semibold">
                  {currentDate.toLocaleString("default", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <span>
                  <IoIosArrowDown size={26} />
                </span>
              </div>

              <div className="text-sm text-gray-[#828282]">
                {showMonthPicker && (
                  <div className="absolute right-0 mt-2 w-[240px] bg-white rounded-2xl shadow-2xl p-6 z-50">
                    {/* Year Header */}
                    <div className="flex items-center justify-between mb-4">
                      <button
                        onClick={() => setYear((prev) => prev - 1)}
                        className="text-lg text-[#444444]"
                      >
                        ❮
                      </button>

                      <p className="font-semibold text-lg text-[#000000]">
                        {year}
                      </p>

                      <button
                        onClick={() => setYear((prev) => prev + 1)}
                        className="text-lg text-[#444444]"
                      >
                        ❯
                      </button>
                    </div>

                    {/* Months Grid */}
                    <div className="grid grid-cols-3 gap-3 text-[#444444]">
                      {[
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "Sep",
                        "Oct",
                        "Nov",
                        "Dec",
                      ].map((month, index) => (
                        <button
                          key={month}
                          onClick={() => {
                            const newDate = new Date(currentDate);
                            newDate.setMonth(index);
                            newDate.setFullYear(year);
                            setCurrentDate(newDate);
                            setShowMonthPicker(false);
                          }}
                          className="py-0.5 rounded-xl text-sm font-medium hover:bg-gray-100"
                        >
                          {month}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                1 {currentDate.toLocaleString("default", { month: "short" })}{" "}
                {year}
                {" - "}
                {totalDays}{" "}
                {currentDate.toLocaleString("default", { month: "short" })}{" "}
                {year}
              </div>
            </div>
          </div>
        </div>

        {/* Calendar */}
        <div className="sm:px-12  sm:py-10">
          {/* Week Days */}
          <div className="grid grid-cols-7 text-center text-[10px] sm:text-base text-gray-500 mb-1 sm:mb-2 border py-1 sm:py-2 rounded-t-xl">
            {days.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-7">
            {/* Empty Spaces */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={i} className="border min-h-[60px] sm:min-h-[100px]" />
            ))}

            {/* Calendar Days */}
            {Array.from({ length: totalDays }, (_, i) => {
              const date = i + 1;

              return (
                <div
                  key={date}
                  className="p-2 text-[#252525] border min-h-[60px] sm:min-h-[100px] flex flex-col justify-between"
                >
                  <p className="text-[8px] md:text-sm text-right">{date}</p>

                  {attendanceData[date] && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-md w-full text-center ${getStatusStyle(
                        attendanceData[date],
                      )}`}
                    >
                      {attendanceData[date]}
                    </span>
                  )}
                </div>
              );
            })}

            {/* Empty After Month Ends */}
            {Array.from({ length: remainingDays }).map((_, i) => (
              <div
                key={`end-${i}`}
                className="border min-h-[60px] sm:min-h-[100px]"
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AttendanceCalendar;
