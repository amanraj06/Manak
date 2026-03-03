import { useState, useMemo } from "react";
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

interface Attendance {
  id: number;
  employeeId: string;
  name: string;
  role: string;
  profile: string;
  checkIn: string;
  checkOut: string;
  hours: string;
}

interface AttendanceTableProps {
  onEmployeeClick: (employee: Employee) => void;
}
const AttendanceTable: React.FC<AttendanceTableProps> = ({
  onEmployeeClick,
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(7);
  const [showFilter, setShowFilter] = useState(false);
  const [filterType, setFilterType] = useState<string | null>(null);

  const attendanceData: Attendance[] = [
    {
      id: 1,
      employeeId: "64891",
      name: "Akshitha Baldia",
      role: "Project Lead",
      profile: "/dp1.svg",
      checkIn: "10:10 AM",
      checkOut: "07:00 PM",
      hours: "9 Hrs 10 Mins",
    },
    {
      id: 2,
      employeeId: "98712",
      name: "Rhea Agarwal",
      role: "Project Lead",
      profile: "/dp2.svg",
      checkIn: "10:15 AM",
      checkOut: "07:10 PM",
      hours: "9 Hrs",
    },
    {
      id: 3,
      employeeId: "98262",
      name: "Aadarsh Surya N...",
      role: "Project Lead",
      profile: "/dp3.svg",
      checkIn: "10:30 AM",
      checkOut: "06:56 PM",
      hours: "9 Hrs",
    },
    {
      id: 4,
      employeeId: "98421",
      name: "Sai Teja",
      role: "Project Lead",
      profile: "/dp4.svg",
      checkIn: "10:40 AM",
      checkOut: "07:10 PM",
      hours: "9 Hrs",
    },
    {
      id: 5,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp5.svg",
      checkIn: "09:49 AM",
      checkOut: "07:05 PM",
      hours: "9 Hrs",
    },
    {
      id: 6,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp6.svg",
      checkIn: "09:56 AM",
      checkOut: "07:20 PM",
      hours: "9 Hrs",
    },
    {
      id: 7,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 8,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 9,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 10,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 11,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 12,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 13,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 14,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 15,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 16,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 17,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 18,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 19,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 20,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 21,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 22,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
    {
      id: 23,
      employeeId: "62198",
      name: "Venkata Sumanth",
      role: "Project Lead",
      profile: "/dp7.svg",
      checkIn: "10:50 AM",
      checkOut: "07:16 PM",
      hours: "9 Hrs",
    },
  ];

  const filteredData = useMemo(() => {
  let data = [...attendanceData];

  if (filterType === "late") {
    data = data.filter((emp) => {
      const hour = parseInt(emp.checkIn.split(":")[0]);
      return hour >= 10;
    });
  }

  return data;
}, [filterType, attendanceData]);

  // Pagination Logic
 const totalPages = Math.ceil(filteredData.length / perPage);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * perPage;
    return filteredData.slice(start, start + perPage);
  }, [currentPage, perPage, filteredData]);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const getPageNumbers = (): (number | string)[] => {
  const pages: (number | string)[] = [];

  if (totalPages <= 3) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1, 2, 3, "...", totalPages);
  }

  return pages;
};

  const startEntry = (currentPage - 1) * perPage + 1;
  const endEntry = Math.min(currentPage * perPage, filteredData.length);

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
            popperPlacement="bottom-start"
            popperClassName="custom-datepicker"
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
          <div className="relative">
  <button
    onClick={() => setShowFilter(!showFilter)}
    className="hidden sm:flex w-full sm:w-auto items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full border border-[#E7E7E7] text-[#637381] text-sm sm:text-base"
  >
    <HiOutlineFilter className="text-base sm:text-lg" />
    <span>Filter</span>
  </button>

  {showFilter && (
    <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-lg p-3 w-40 z-50">
      <button
        onClick={() => {
          setFilterType("late");
          setShowFilter(false);
          setCurrentPage(1);
        }}
        className="block w-full text-left px-2 py-1 hover:bg-gray-100 text-sm"
      >
        Late Check-In
      </button>

      <button
        onClick={() => {
          setFilterType(null);
          setShowFilter(false);
          setCurrentPage(1);
        }}
        className="block w-full text-left px-2 py-1 hover:bg-gray-100 text-sm"
      >
        Clear Filter
      </button>
    </div>
  )}
</div>
        </div>
      </div>

      {/*Table*/}
      <div className="bg-white border-t shadow rounded-xl md:w-full xl:w-full overflow-hidden">
        <div className="hidden md:block w-full overflow-x-auto md:overflow-x-auto xl:overflow-x-hidden">
          <table className="min-w-[700px] md:min-w-[600px] lg:min-w-[700px] text-center table-fixed w-full">
            <thead>
              <tr className="text-[#D52819] bg-[#FFF8F7] text-[10px] md:text-xs xl:text-sm">
                <th className="py-3 font-semibold w-[15%]">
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
              {paginatedData.map((emp, index) => (
                <tr
                  key={`${emp.id}-${index}`}
                  className="border-b cursor-pointer hover:bg-gray-50"
                  onClick={() =>
                    onEmployeeClick({
                      name: emp.name,
                      role: emp.role,
                      profile: emp.profile,
                    })
                  }
                >
                  <td className="py-2 px-2 md:px-4 text-[#000000] font-medium">
                    {emp.employeeId}
                  </td>
                  <td className="py-2 px-2 md:px-4">
                    <div className="flex items-center gap-2 md:gap-3">
                      <img
                        src={emp.profile}
                        alt="profile"
                        className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="text-left overflow-hidden">
                        <p className="font-medium text-[#000000] truncate ">
                          {emp.name}
                        </p>
                        <p className="text-[10px] md:text-xs text-[#999999]">
                          {emp.role}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2 px-2 md:px-4 font-medium text-[#000000]">
                    {emp.checkIn}
                  </td>
                  <td className="py-2 px-2 md:px-4 text-[#808080] whitespace-nowrap">
                    <span className="text-[#E6E6E6]">────</span> {emp.hours}
                    <span className="text-[#E6E6E6]">────</span>
                  </td>
                  <td className="py-2 px-2 md:px-4 font-medium text-[#000000]">
                    {emp.checkOut}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Layout */}
        <div className="md:hidden space-y-4">
          {paginatedData.map((emp) => (
            <div
              key={emp.id}
              className="bg-white shadow rounded-xl p-4 border cursor-pointer hover:bg-gray-50 transition"
              onClick={() =>
                onEmployeeClick({
                  name: emp.name,
                  role: emp.role,
                  profile: emp.profile,
                })
              }
            >
              {/* Profile */}
              <div className="flex items-center gap-3 mb-3">
                <img src={emp.profile} className="w-12 h-12 rounded-full" />
                <div>
                  <p className="text-xs text-[#999999]">#{emp.employeeId}</p>
                  <p className="font-semibold text-[#000000]">{emp.name}</p>
                </div>
              </div>
              {/* Time Section */}
              <div className="flex justify-between text-sm text-[#999999] mb-2">
                <div>
                  <p>Check-In</p>
                  <p className="font-semibold text-[#000000]">{emp.checkIn}</p>
                </div>
                <div className="text-center">
                  <p className="text-[#000000] text-[6px]">-------------</p>
                  <p className="text-xs text-[#999999]">{emp.hours}</p>
                </div>
                <div className="text-right">
                  <p>Check-Out</p>
                  <p className="font-semibold text-[#000000]">{emp.checkOut}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination (Desktop + Mobile Both) */}
        <div className="md:block xl:flex items-center justify-between px-5 py-4 border-b rounded-xl bg-white">
          <p className="flex text-[10px] md:text-xs xl:text-[13px] text-[#868686] font-medium  md:justify-start py-2">
            Showing {startEntry} to {endEntry} of {filteredData.length}{" "}
            results
          </p>

          <div className="flex flex-wrap items-center gap-1 md:gap-4 md:justify-start xl:px-18">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="text-[#CCCCCC] text-xs md:text-sm"
            >
              Prev
            </button>

            {getPageNumbers().map((page, index) =>
              page === "..." ? (
                <span key={index} className="px-2 text-[#284867]">
                  ...
                </span>
              ) : (
                <button
                  key={index}
                  onClick={() => setCurrentPage(Number(page))}
                  className={`flex items-center justify-center w-6 h-6 md:w-8 md:h-8 rounded-md text-xs md:text-sm
  ${
    currentPage === page
      ? "bg-[#2F80ED] text-white border-none"
              : "border text-[#284867]"
  }`}
                >
                  {page}
                </button>
              ),
            )}

            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="text-xs md:text-sm text-[#284867]"
            >
              Next
            </button>

            <select
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="xl:ml-20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[#284867] bg-[#F0F0FF] text-xs sm:text-sm md:text-base outline-none md:justify-end"
            >
              <option value={7}>7 per page</option>
              <option value={10}>10 per page</option>
              <option value={50}>50 per page</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AttendanceTable;
