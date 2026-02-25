import { useState } from "react";
import profile from "../assets/profile.svg";
import { RxCrossCircled } from "react-icons/rx";
import { MdOutlineCheckCircle, MdHistory } from "react-icons/md";
import { FaRegCalendarAlt } from "react-icons/fa";
import React from "react";

interface LeavePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

/* ---------------Leave Requests Data Array-------------- */

interface LeaveRequestData {
  id: number;
  name: string;
  role: string;
  leaveType: string;
  from: string;
  to: string;
  image: string;
}

const leaveRequests: LeaveRequestData[] = [
  {
    id: 1,
    name: "Ankit Kumar",
    role: "Project Analyst",
    leaveType: "Casual Leave",
    from: "10-06-2025",
    to: "10-06-2025",
    image: profile,
  },
  {
    id: 2,
    name: "Sai Teja",
    role: "Project Analyst",
    leaveType: "Half-Day",
    from: "10-06-2025",
    to: "10-06-2025",
    image: "/dp4.svg",
  },
  {
    id: 3,
    name: "Rhea Agarwal",
    role: "Project Analyst",
    leaveType: "Sick Leave",
    from: "10-06-2025",
    to: "10-06-2025",
    image: "/dp.svg",
  },
  {
    id: 4,
    name: "Venkata Sumanth",
    role: "Project Analyst",
    leaveType: "Casual Leave",
    from: "10-06-2025",
    to: "10-06-2025",
    image: "/dp6.svg",
  },
  {
    id: 5,
    name: "Akshitha Baldia",
    role: "Project Analyst",
    leaveType: "Leave",
    from: "10-06-2025",
    to: "10-06-2025",
    image: "/dp1.svg",
  },
  {
    id: 6,
    name: "Aadarsh Surya N...",
    role: "Project Analyst",
    leaveType: "Leave",
    from: "10-06-2025",
    to: "10-06-2025",
    image: "/dp3.svg",
  },
];

/* --------------Component----------------- */

const LeavePopup: React.FC<LeavePopupProps> = ({ isOpen, onClose }) => {
  const [actionData, setActionData] = useState<{
  id: number;
  type: "approved" | "rejected";
} | null>(null);
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl relative w-[320px] md:w-[480px] xl:w-[620px] h-[44vh] md:h-[42vh] xl:h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-6 md:px-8 xl:px-10 py-4 md:py-6 xl:py-8 border-b border-[#CCCCCC]">
          <div className="relative inline-block">
            <FaRegCalendarAlt className="text-xl md:text-2xl xl:text-3xl text-black" />
            <MdHistory className="absolute top-1/3 right-0 translate-x-1/2 -translate-y-1/2 text-[16px] md:text-[20px] xl:text-[22px] bg-white text-black rounded-full scale-x-[-1]" />
          </div>

          <h2 className="text-xl md:text-2xl xl:text-3xl font-semibold">
            Leave Requests
          </h2>
        </div>

        {/* Leave Cards */}
        <div className="p-3 sm:p-4 overflow-y-auto flex-1 scrollbar-hide">
          {leaveRequests.map((leave) => {

            const isApproved =
              actionData?.id === leave.id &&
              actionData.type === "approved";

            const isRejected =
              actionData?.id === leave.id &&
              actionData.type === "rejected";

            return (
            <div
              key={leave.id}
              className="border rounded-xl px-5 py-5 mb-4 shadow-[0_2px_3px_rgba(0,0,0,0.04),2px_0_3px_rgba(0,0,0,0.03),-2px_0_3px_rgba(0,0,0,0.03)]"
            >
              {/* Top Section */}
              <div className="py-4 p-2 sm:p-3 mb-3 flex items-center gap-3 sm:gap-4">
                <img
                  src={leave.image}
                  alt={leave.image}
                  className="w-6 md:w-8 xl:w-10 h-6 md:h-8 xl:h-10 rounded-full"
                />

                <div className="overflow-hidden">
                  <p className="font-semibold text-xs md:text-sm xl:text-base text-black">
                    {leave.name}
                  </p>
                  <p className="text-[10px] md:text-xs xl:text-sm text-[#999999]">
                    {leave.role}
                  </p>
                </div>

                {/* Dynamic Leave Badge */}
                <div
                  className={`ml-auto text-right rounded-lg px-3 py-1
                  ${
                    leave.leaveType === "Half-Day"
                      ? "bg-[#F7F7FF] text-[#0698AD]"
                      : "bg-[#FFF9EA] text-[#B98500]"
                  }`}
                >
                  <span className="text-[10px] md:text-xs xl:text-base">
                    {leave.leaveType}
                  </span>
                </div>
              </div>

              {/* Dates */}
              <div className="flex items-center px-2 sm:px-8 gap-1 text-xs md:text-xs xl:text-sm whitespace-nowrap">
                <p>
                  <span className="text-[#4D4D4D] text-xs">From</span> <br />
                  <span className="text-black font-bold">{leave.from}</span>
                </p>

                <span className="flex justify-center w-full text-black text-[1px] md:text-[4px] xl:text-[6px]">
                  -----------------------------------------------------------------
                </span>

                <p>
                  <span className="text-[#4D4D4D] text-xs">To</span> <br />
                  <span className="text-black font-bold">{leave.to}</span>
                </p>
              </div>

              {/* Buttons with Slide + Blur */}
<div className="flex gap-6 mt-10 relative">

  {/* Sliding Blur Overlay */}
  <div
    className={`absolute top-0 left-0 h-12 rounded-lg flex items-center justify-center
      font-semibold text-white backdrop-blur-2xl border border-white/20 shadow-md
      transform origin-left transition-all duration-700 ease-out
      ${
        isRejected
          ? "bg-[#F65244]/40 left-0 w-full scale-x-100"
          : isApproved
          ? "bg-[#B6B158]/30 left-0 w-full scale-x-100"
          : "w-0 scale-x-0"
      }`}
  >
    {isRejected && (
      <>
        <RxCrossCircled className="mr-2" /> Rejected
      </>
    )}
    {isApproved && (
      <>
        <MdOutlineCheckCircle className="mr-2" /> Approved
      </>
    )}
  </div>

  {/* Reject Button */}
  <button
    onClick={() => setActionData({ id: leave.id, type: "rejected" })
  }
    className={`flex-1 h-12 rounded-lg text-white font-semibold transition-all duration-500
      ${isApproved || isRejected ? "opacity-0 pointer-events-none" : "bg-[#F65244] opacity-100"}`}
  >
    <RxCrossCircled className="inline mr-2" /> Reject
  </button>

  {/* Approve Button */}
  <button
    onClick={() =>setActionData({ id: leave.id, type: "approved" })
    }
    className={`flex-1 h-12 rounded-lg text-white font-semibold transition-all duration-500
      ${isApproved || isRejected ? "opacity-0 pointer-events-none" : "bg-[#B6B158] opacity-100"}`}
  >
    <MdOutlineCheckCircle className="inline mr-2" /> Approve
  </button>
</div>
            </div>
            );
})}
        </div>
      </div>
    </div>
  );
};

export default LeavePopup;