import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarDays } from "react-icons/fa6";
import { HiOutlineFilter } from "react-icons/hi";
import { FaIdCardAlt } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa6";
import { LiaCalendarCheckSolid, LiaCalendarTimes } from "react-icons/lia";

interface Employee {
  name: string;
  role: string;
  profile: string;
}
interface AttendanceTableProps {
  onEmployeeClick: (employee: Employee) => void;
}
const AttendanceTable: React.FC<AttendanceTableProps> = ({
  onEmployeeClick,
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  return (
    <div className="grid col-span-5 gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl md:text-xl xl:text-3xl text-[#000000] font-semibold">
          Attendance Overview
        </h2>
        <div className="flex items-center gap-4">
          {/*Calender*/}
          <DatePicker
            selected={selectedDate}
            onChange={(date: Date | null) => setSelectedDate(date)}
            customInput={
              <button className="flex items-center justify-center sm:justify-start gap-2 px-6 sm:px-4 py-2 sm:py-2 rounded-full border border-[#BBBDE4] bg-[#F0F0FF] text-[#2D328F] text-sm sm:text-base">
                <FaCalendarDays />
                {selectedDate
                  ? selectedDate.toLocaleDateString("en-IN")
                  : "Select Date"}
              </button>
            }
          />

          {/* Filter */}
          <button className="hidden sm:flex w-full sm:w-auto items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full border border-[#E7E7E7] text-[#637381] text-sm sm:text-base">
            <HiOutlineFilter className="text-base sm:text-lg" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/*Table*/}
      <div className="bg-white border-t shadow rounded-xl md:w-full xl:w-full overflow-hidden">
        <div className="hidden md:block w-full overflow-x-auto md:overflow-x-auto xl:overflow-x-hidden">
          <table className="min-w-[700px] md:min-w-[600px] lg:min-w-[700px] text-center table-auto">
            <thead>
              <tr className="text-[#D52819] bg-[#FFF8F7] text-[10px] md:text-xs xl:text-sm">
                <th className="py-3 font-semibold">
                  <div className="flex items-center justify-center px-2 md:px-6 xl:px-8 gap-2 whitespace-nowrap ">
                    <FaIdCardAlt className="text-xs xl:text-sm" />
                    Employee ID
                  </div>
                </th>
                <th className="py-3 font-semibold">
                  <div className="flex items-center justify-centerpx-2 md:px-6 xl:px-8 gap-2 whitespace-nowrap">
                    <FaUserTie className="text-xs md:text-sm" /> Employee Name
                  </div>
                </th>
                <th className="py-3 font-semibold">
                  <div className="flex items-center justify-center px-2 md:px-6 xl:px-8 gap-2 whitespace-nowrap">
                    <LiaCalendarCheckSolid className="text-xs md:text-sm" />
                    Check-In
                  </div>
                </th>
                <th className="py-3 font-semibold">
                  <div className="flex items-center justify-center gap-2"></div>
                </th>
                <th className="py-3 font-semibold">
                  <div className="flex items-center justify-center px-2 md:px-6 xl:px-8 gap-2 whitespace-nowrap">
                    <LiaCalendarTimes className="text-xs md:text-sm" />
                    Check-Out
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="md:text-xs xl:text-sm">
              <tr
                className="border-b cursor-pointer hover:bg-gray-50"
                onClick={() =>
                  onEmployeeClick({
                    name: "Sai Teja",
                    role: "Project Lead",
                    profile: "/dp1.svg",
                  })
                }
              >
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">64891</td>
                <td className="py-2 px-2 md:px-4">
                  <div className="flex items-center gap-2 md:gap-3">
                    <img
                      src="/dp1.svg"
                      alt="profile"
                      className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="text-left overflow-hidden">
                      <p className="font-medium text-[#000000] truncate ">
                        Akshitha Baldia
                      </p>
                      <p className="text-[10px] md:text-xs text-[#999999]">
                        Project Lead
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-2 px-2 md:px-4 font-medium text-[#000000]">10:10 AM</td>
                <td className="py-2 px-2 md:px-4 text-[#808080] whitespace-nowrap">
                  <span className="text-[#E6E6E6]">────</span> 9 Hrs 10 Mins<span className="text-[#E6E6E6]">────</span>
                </td>
                <td className="py-2 px-2 md:px-4 font-medium text-[#000000]">07:00 PM</td>
              </tr>

              <tr className="border-b">
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">98712</td>
                <td className="py-2 px-2 md:px-4">
                  <div className="flex items-center gap-2 md:gap-3">
                    <img
                      src="/dp2.svg"
                      alt="profile"
                      className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="text-left overflow-hidden">
                      <p className="text-[#000000] font-medium truncate">
                        Rhea Agarwal
                      </p>
                      <p className="text-[10px] md:text-xs text-[#999999]">
                        Project Lead
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">10:15 AM</td>
                <td className="py-2 px-2 md:px-4 text-[#808080]">
                  <span className="text-[#E6E6E6]">────</span> 9 Hrs <span className="text-[#E6E6E6]">────</span>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">07:10 PM</td>
              </tr>

              <tr className="border-b">
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">98262</td>
                <td className="py-2 px-2 md:px-4">
                  <div className="flex items-center gap-2 md:gap-3">
                    <img
                      src="/dp3.svg"
                      alt="profile"
                      className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="text-left overflow-hidden">
                      <p className="text-[#000000] font-medium truncate">
                        Aadarsh Surya N...
                      </p>
                      <p className="text-[10px] md:text-xs text-[#999999] font-medium">
                        Project Lead
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">10:30 AM</td>
                <td className="py-2 px-2 md:px-4 text-[#808080]">
                  <span className="text-[#E6E6E6]">────</span> 9 Hrs <span className="text-[#E6E6E6]">────</span>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">06:56 PM</td>
              </tr>

              <tr className="border-b">
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">98421</td>
                <td className="py-2 px-2 md:px-4">
                  <div className="flex items-center gap-2 md:gap-3">
                    <img
                      src="/dp4.svg"
                      alt="profile"
                      className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="text-left overflow-hidden">
                      <p className="text-[#000000] font-medium truncate">
                        Sai Teja
                      </p>
                      <p className="text-[10px] md:text-xs text-[#999999] font-medium">
                        Project Lead
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">10:40 AM</td>
                <td className="py-2 px-2 md:px-4 text-[#808080]">
                  <span className="text-[#E6E6E6]">────</span> 9 Hrs <span className="text-[#E6E6E6]">────</span>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">07:10 PM</td>
              </tr>

              <tr className="border-b">
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">62198</td>
                <td className="py-2 px-2 md:px-4">
                  <div className="flex items-center gap-2 md:gap-3">
                    <img
                      src="/dp5.svg"
                      alt="profile"
                      className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="text-left overflow-hidden">
                      <p className="text-[#000000] font-medium truncate">
                        Venkata Sumanth
                      </p>
                      <p className="text-[10px] md:text-xs text-[#999999] font-medium">
                        Project Lead
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">09:49 AM</td>
                <td className="py-2 px-2 md:px-4  text-[#808080]">
                  <span className="text-[#E6E6E6]">────</span> 9 Hrs <span className="text-[#E6E6E6]">────</span>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">07:05 PM</td>
              </tr>

              <tr className="border-b">
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">62198</td>
                <td className="py-2 px-2 md:px-4">
                  <div className="flex items-center gap-2 md:gap-3">
                    <img
                      src="/dp6.svg"
                      alt="profile"
                      className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="text-left overflow-hidden">
                      <p className="text-[#000000] font-medium truncate">
                        Venkata Sumanth
                      </p>
                      <p className="text-[10px] sm:text-xs text-[#999999] font-medium">
                        Project Lead
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">09:56 AM</td>
                <td className="py-2 px-2 md:px-4 text-[#808080]">
                  <span className="text-[#E6E6E6]">────</span> 9 Hrs <span className="text-[#E6E6E6]">────</span>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">07:20 PM</td>
              </tr>

              <tr className="border-b">
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">62198</td>
                <td className="py-2 px-2 md:px-4">
                  <div className="flex items-center gap-2 md:gap-3">
                    <img
                      src="/dp7.svg"
                      alt="profile"
                      className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="text-left overflow-hidden">
                      <p className="text-[#000000] font-medium truncate">
                        Venkata Sumanth
                      </p>
                      <p className="text-[10px] md:text-xs text-[#999999] font-medium">
                        Project Lead
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">10:50 AM</td>
                <td className="py-2 px-2 md:px-4 text-[#808080]">
                  <span className="text-[#E6E6E6]">────</span> 9 Hrs <span className="text-[#E6E6E6]">────</span>
                </td>
                <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">07:16 PM</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="hidden md:block xl:flex items-center justify-between px-6 py-4 border-b rounded-xl bg-white">
          {/* Left Text */}
          <p className="flex text-[10px] md:text-xs xl:text-sm text-[#868686] font-medium ml-8 md:justify-center">
            Showing 1 to 7 of 54 results
          </p>

          {/* Pagination Controls */}
          <div className="flex items-center gap-1 md:gap-3 md:justify-center">
            <button className="text-[#CCCCCC] text-xs md:text-sm">Prev</button>

            <button className="w-6 h-6 md:w-8 md:h-8 rounded-md bg-[#2F80ED] text-white text-xs md:text-sm">
              1
            </button>

            <button className="w-6 h-6 md:w-8 md:h-8 rounded-md border text-[#284867] text-xs md:text-sm">
              2
            </button>

            <button className="w-6 h-6 md:w-8 md:h-8 rounded-md border text-[#284867] text-xs md:text-sm">
              3
            </button>

            <span className="px-2 text-[#284867]">...</span>

            <button className="w-6 h-6 md:w-8 md:h-8 rounded-md border text-[#284867] text-xs md:text-sm">
              10
            </button>

            <button className="text-xs md:text-sm text-[#284867]">Next</button>

            {/* Per Page Dropdown */}
            <select className="ml-4 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[#284867] bg-[#F0F0FF] text-xs sm:text-sm md:text-base outline-none">
              <option>10 per page</option>
              <option>20 per page</option>
              <option>50 per page</option>
            </select>
          </div>
        </div>

        {/* Mobile Card Layout */}
        <div className="md:hidden space-y-4">
          <div className="bg-white shadow rounded-xl p-4 border cursor-pointer hover:bg-gray-50 transition"
          onClick={() =>
    onEmployeeClick({
      name: "Akshith baldia",
      role: "Project Lead",
      profile: "/dp1.svg",
    })
     }>
            {/* Profile */}
            <div className="flex items-center gap-3 mb-3">
              <img src="/dp1.svg" className="w-12 h-12 rounded-full" />
              <div>
                <p className="text-xs text-[#999999]">#64891</p>
                <p className="font-semibold text-[#000000]">Akshith Baldia</p>
              </div>
            </div>
            {/* Time Section */}
            <div className="flex justify-between text-sm text-[#999999] mb-2">
              <div>
                <p>Check-In</p>
                <p className="font-semibold text-[#000000]">10:00 AM</p>
              </div>
              <div className="text-center">
                <p className="text-[#000000] text-[6px]">-------------</p>
                <p className="text-xs text-[#999999]">09 Hrs 10 mins</p>
              </div>
              <div className="text-right">
                <p>Check-Out</p>
                <p className="font-semibold text-[#000000]">07:00 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-xl p-4 border">
            {/* Profile */}
            <div className="flex items-center gap-3 mb-3">
              <img src="/dp2.svg" className="w-12 h-12 rounded-full" />
              <div>
                <p className="text-xs text-[#999999]">#98712</p>
                <p className="font-semibold text-[#000000]">Rhea Agarwal</p>
              </div>
            </div>
            {/* Time Section */}
            <div className="flex justify-between text-sm text-[#999999] mb-2">
              <div>
                <p>Check-In</p>
                <p className="font-semibold text-[#000000]">10:15 AM</p>
              </div>
              <div className="text-center">
                <p className="text-[#000000] text-[6px]">-------------</p>
                <p className="text-xs text-[#999999]">09 Hrs</p>
              </div>
              <div className="text-right">
                <p>Check-Out</p>
                <p className="font-semibold text-[#000000]">07:10 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-xl p-4 border">
            {/* Profile */}
            <div className="flex items-center gap-3 mb-3">
              <img src="/dp3.svg" className="w-12 h-12 rounded-full" />
              <div>
                <p className="text-xs text-[#999999]">#98262</p>
                <p className="font-semibold text-[#000000]">
                  Aadarsh Surya N...
                </p>
              </div>
            </div>
            {/* Time Section */}
            <div className="flex justify-between text-sm text-[#999999] mb-2">
              <div>
                <p>Check-In</p>
                <p className="font-semibold text-[#000000]">10:30 AM</p>
              </div>
              <div className="text-center">
                <p className="text-[#000000] text-[6px]">-------------</p>
                <p className="text-xs text-[#999999]">09 Hrs</p>
              </div>
              <div className="text-right">
                <p>Check-Out</p>
                <p className="font-semibold text-[#000000]">06:56 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-xl p-4 border">
            {/* Profile */}
            <div className="flex items-center gap-3 mb-3">
              <img src="/dp4.svg" className="w-12 h-12 rounded-full" />
              <div>
                <p className="text-xs text-[#999999]">#98421</p>
                <p className="font-semibold text-[#000000]">Sai Teja</p>
              </div>
            </div>
            {/* Time Section */}
            <div className="flex justify-between text-sm text-[#999999] mb-2">
              <div>
                <p>Check-In</p>
                <p className="font-semibold text-[#000000]">10:40 AM</p>
              </div>
              <div className="text-center">
                <p className="text-[#000000] text-[6px]">-------------</p>
                <p className="text-xs text-[#999999]">09 Hrs</p>
              </div>
              <div className="text-right">
                <p>Check-Out</p>
                <p className="font-semibold text-[#000000]">07:10 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-xl p-4 border">
            {/* Profile */}
            <div className="flex items-center gap-3 mb-3">
              <img src="/dp5.svg" className="w-12 h-12 rounded-full" />
              <div>
                <p className="text-xs text-[#999999]">#62198</p>
                <p className="font-semibold text-[#000000]">Venkata Sumanth</p>
              </div>
            </div>
            {/* Time Section */}
            <div className="flex justify-between text-sm text-[#999999] mb-2">
              <div>
                <p>Check-In</p>
                <p className="font-semibold text-[#000000]">09:49 AM</p>
              </div>
              <div className="text-center">
                <p className="text-[#000000] text-[6px]">-------------</p>
                <p className="text-xs text-[#999999]">09 Hrs</p>
              </div>
              <div className="text-right">
                <p>Check-Out</p>
                <p className="font-semibold text-[#000000]">07:05 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-xl p-4 border">
            {/* Profile */}
            <div className="flex items-center gap-3 mb-3">
              <img src="/dp6.svg" className="w-12 h-12 rounded-full" />
              <div>
                <p className="text-xs text-[#999999]">#62198</p>
                <p className="font-semibold text-[#000000]">Venkata Sumanth</p>
              </div>
            </div>
            {/* Time Section */}
            <div className="flex justify-between text-sm text-[#999999] mb-2">
              <div>
                <p>Check-In</p>
                <p className="font-semibold text-[#000000]">09:56 AM</p>
              </div>
              <div className="text-center">
                <p className="text-[#000000] text-[6px]">-------------</p>
                <p className="text-xs text-[#999999]">09 Hrs</p>
              </div>
              <div className="text-right">
                <p>Check-Out</p>
                <p className="font-semibold text-[#000000]">07:20 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-xl p-4 border">
            {/* Profile */}
            <div className="flex items-center gap-3 mb-3">
              <img src="/dp7.svg" className="w-12 h-12 rounded-full" />
              <div>
                <p className="text-xs text-[#999999]">#62198</p>
                <p className="font-semibold text-[#000000]">Venkata Sumanth</p>
              </div>
            </div>
            {/* Time Section */}
            <div className="flex justify-between text-sm text-[#999999] mb-2">
              <div>
                <p>Check-In</p>
                <p className="font-semibold text-[#000000]">10:50 AM</p>
              </div>
              <div className="text-center">
                <p className="text-[#000000] text-[6px]">-------------</p>
                <p className="text-xs text-[#999999]">09 Hrs</p>
              </div>
              <div className="text-right">
                <p>Check-Out</p>
                <p className="font-semibold text-[#000000]">07:16 PM</p>
              </div>
            </div>
          </div>

          {/* Mobile Pagination */}
          <div className="md:hidden bg-white rounded-xl shadow border p-4 space-y-3">
            {/* Result Text */}
            <p className="text-xs text-[#868686] text-center">
              Showing 1 to 7 of 54 results
            </p>

            {/* Buttons */}
            <div className="flex items-center justify-center gap-2">
              <button className="text-[#CCCCCC] text-xs">Prev</button>

              <button className="w-7 h-7 rounded-md bg-[#2F80ED] text-white text-xs">
                1
              </button>

              <button className="w-7 h-7 rounded-md border text-[#284867] text-xs">
                2
              </button>

              <button className="w-7 h-7 rounded-md border text-[#284867] text-xs">
                3
              </button>

              <span className="text-[#284867]">...</span>

              <button className="w-7 h-7 rounded-md border text-[#284867] text-xs">
                10
              </button>

              <button className="text-xs text-[#284867]">Next</button>
            </div>

            {/* Per Page */}
            <div className="flex justify-center">
              <select className="px-3 py-1.5 rounded-full text-[#284867] bg-[#F0F0FF] text-xs outline-none">
                <option>10 per page</option>
                <option>20 per page</option>
                <option>50 per page</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceTable;
