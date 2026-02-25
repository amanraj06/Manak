import { useState } from "react";
import StatsCard from "../components/StateCard";
import Attendence from "../components/AttendanceTable";
import Leave from "../components/LeaveRequest";
import AttendanceCalendar from "../components/AttendanceCalendar";
import { BsPersonFillCheck } from "react-icons/bs";
import { FaPersonWalkingArrowRight } from "react-icons/fa6";
import { FaUsers } from "react-icons/fa";

const AdminDashboard = () => {
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);

  return (
    <div className="bg-[#FFFFFF] min-h-screen py-8 xl:py-16 md:py-10">
      <div className="max-w-7xl mx-auto px-6 xl:px-2 md:px-8">
        {selectedEmployee ? (
          <AttendanceCalendar
            onBack={() => setSelectedEmployee(null)}
            employeeName={selectedEmployee.name}
            role={selectedEmployee.role}
            profile={selectedEmployee.profile}
          />
        ) : (
          <>
        <div className="flex items-center justify-between xl:px-6 mb-6 md:mb-8 xl:mb-9">
          <h1 className="text-2xl xl:text-5xl md:text-4xl font-semibold">
            Hey, Admin
          </h1>

          <div className="flex xl:items-center items-center xl:justify-end gap-2">
            {/* Left Gradient Line */}
            <div className="hidden md:block w-[1px] xl:w-[2px] md:w-[2px] h-10 xl:h-16 md:h-15 bg-gradient-to-b from-[#FFFFFF] via-[#19C6DF] to-[#FFFFFF] rounded-full mr-5"></div>

            <div className="text-right">
              <p className="text-[10px] xl:text-xl md:text-base text-[#19C6DF] font-semibold">
                TODAY
              </p>
              <p className="text-base xl:text-4xl md:text-2xl text-[#2D328F] font-semibold">
                2 June 2025
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="hidden md:flex gap-4 pb-2 mb-8">
          <StatsCard
            title="Total Employees"
            value="2,154"
            color="text-[#066E79]"
            titleColor="text-[#198591]"
            icon={<FaUsers />}
            iconColor="text-[#198591]"
            iconBg="bg-[#E2FCFF]"
            shadow="shadow-[0_6px_12px_rgba(200,235,245,1)]"
          />
          <StatsCard
            title="Present"
            value="1,984"
            color="text-[#28A745]"
            titleColor="text-[#33D959]"
            icon={<BsPersonFillCheck />}
            iconColor="text-[#28A745]"
            iconBg="bg-[#F0FFF3]"
            shadow="shadow-[0_6px_12px_rgba(205,240,210,1)]"
          />
          <StatsCard
            title="On Leave"
            value="156"
            color="text-[#FFA500]"
            titleColor="text-[#FFA500]"
            icon={<FaPersonWalkingArrowRight />}
            iconColor="text-[#FFBB3F]"
            iconBg="bg-[#FFF9ED]"
            shadow="shadow-[0_8px_12px_rgba(215,210,195,1)]"
          />
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden flex flex-col gap-4 pb-2 mb-8">
          <StatsCard
            title="Total Employees"
            value="2,154"
            color="text-[#066E79]"
            titleColor="text-[#198591]"
            icon={<FaUsers />}
            iconColor="text-[#198591]"
            iconBg="bg-[#E2FCFF]"
            shadow="shadow-[0_6px_12px_rgba(226,252,255,0.9)]"
          />
          <div className="flex gap-4">
            <div className="w-1/2">
              <StatsCard
                title="Present"
                value="1,984"
                color="text-[#28A745]"
                titleColor="text-[#33D959]"
                icon={<BsPersonFillCheck />}
                iconColor="text-[#28A745]"
                iconBg="bg-[#F0FFF3]"
                shadow="shadow-[0_6px_12px_rgba(240,255,243,0.9)]"
              />
            </div>
            <div className="w-1/2">
              <StatsCard
                title="On Leave"
                value="156"
                color="text-[#FFA500]"
                titleColor="text-[#FFA500]"
                icon={<FaPersonWalkingArrowRight />}
                iconColor="text-[#FFBB3F]"
                iconBg="bg-[#FFF9ED]"
                shadow="shadow-[0_8px_12px_rgba(255,249,237,0.9)]"
              />
            </div>
          </div>
        </div>

        {/* Mobile Leave - Stats ke niche */}
<div className="md:hidden mb-8">
  <Leave />
</div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-6 xl:grid-cols-7 gap-2 md:gap-4">
          <div className="md:col-span-4 xl:col-span-5">
            <Attendence onEmployeeClick={setSelectedEmployee} />
          </div>
          <div className="hidden md:flex md:col-span-2 xl:col-span-2 xl:justify-end md:justify-end">
            <Leave />
          </div>
        </div>
      </>
        )}
    </div>
    </div>
  );
};

export default AdminDashboard;
