import { RxCrossCircled } from "react-icons/rx";
import { MdOutlineCheckCircle, MdErrorOutline } from "react-icons/md";
import { FaCalendarAlt } from "react-icons/fa";
import { IoExitOutline } from "react-icons/io5";
import { GrNotes } from "react-icons/gr";
import React from "react";
import  type {LeaveItem}  from "../components/LeaveRequest";

interface LeaveDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  leaveItem: LeaveItem | null;
  actionData: {
    id: number;
    type: "rejected" | "approved"
  } | null;
  setActionData: React.Dispatch<
    React.SetStateAction<{ id: number; type: "rejected" | "approved" } | null>
  >;
  setStatusMap: React.Dispatch<
  React.SetStateAction<Record<number, "idle" | "rejected" | "approved">>
>;
}

export default function LeaveDetailsModal({
  isOpen,
  onClose,
  leaveItem,
  actionData,
  setActionData,
  setStatusMap,
}: LeaveDetailsModalProps) {
  if (!leaveItem) return null;

  const isApproved =
    actionData?.id === leaveItem.id && actionData.type === "approved";

  const isRejected =
    actionData?.id === leaveItem.id && actionData.type === "rejected";

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center pointer-events-none`}>
      {/* Overlay */}
      <div className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0"
        }`}
         onClick={onClose} 
         />

      {/* Modal */}
      <div className={`relative bg-white w-[320px] md:w-[480px] xl:w-[620px] rounded-3xl p-6 md:p-6 h-auto
      transform transition-all duration-500 ease-in-out
       ${isOpen ? "translate-y-0 opacity-100 scale-100" : "translate-y-full opacity-0 scale-95"}
          pointer-events-auto`}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
          <div className="flex items-center gap-4">
            <img
              src={leaveItem.image}
              alt="profile"
              className="w-10 md:w-11 xl:w-12 h-10 md:h-11 xl:h-12 rounded-full object-cover"
            />
            <div className="flex items-center gap-2 flex-wrap">
              <div className="min-w-0">
              <h2 className="text-base md:text-lg xl:text-2xl font-semibold text-[#000000] whitespace-nowrap overflow-hidden text-ellipsis max-w-[180px]">
                {leaveItem.name}
              </h2>
              <p className="text-[#999999] text-xs md:text-sm xl:text-base whitespace-nowrap">{leaveItem.role}</p>
            </div>

          <button
            className={`flex items-center gap-1 border px-3 py-1 rounded-full whitespace-nowrap
              ${
                leaveItem.type === "Half-Day"
                  ? "bg-[#F7F7FF] border-[#FFF9EA] text-xs md:text-sm xl:text-base text-[#0698AD] font-semibold px-4"
                    : "bg-[#FFF9EA] border-[#FFF9EA] text-xs md:text-sm xl:text-base text-[#B98500] font-semibold px-6"
              }`}
          >
            {leaveItem.type}
          </button>
          </div>
          </div>

          <button
            className="flex items-center gap-1 border px-3 py-1 rounded-full self-start md:self-auto
                  border-[#E6E6E6]"
          >
            <MdErrorOutline className="text-xl text-[#888888]" />
            <span className="text-xs md:text-sm xl:text-base text-[#888888] whitespace-nowrap">
              Revoke Leave</span>
          </button>
        </div>

        {/* Dates */}
        <div className="flex justify-between items-center mb-10 text-[#4D4D4D] px-2 md:px-4 xl:px-6">
          <div>
            <p className=" text-[10px] md:text-xs xl:text-sm">From</p>
            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-black text-xs" />
              <p className="font-semibold text-[10px] md:text-xs xl:text-base text-black whitespace-nowrap">
                {leaveItem.from}
              </p>
            </div>
          </div>

          <div>
            <p className="text-[#999999] tracking-widest text-[8px] md:text-[10px] xl:text-[10px] flex justify-center">
              {leaveItem.from === leaveItem.to ? "1 DAY" : "2 DAYS"}
            </p>
            <p className="text-[1.5px] md:text-[4px] xl:text-[4px] text-black">
              --------------------------------------------------------------
            </p>
          </div>

          <div className="text-right">
            <p className="text-[10px] md:text-xs xl:text-sm">To</p>
            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-black text-xs" />
              <p className="font-semibold text-[10px] md:text-xs xl:text-base text-black whitespace-nowrap">
                {leaveItem.to}
              </p>
            </div>
          </div>
        </div>

        {/* Info Fields */}
        <div className="space-y-8">
          {leaveItem.type !== "Half-Day" && (
            <div className="relative mt-4">
              <p className="absolute -top-2 left-4 bg-white px-2 text-[8px] md:text-xs xl:text-xs text-[#B3B3B3] flex items-center gap-1">
                <IoExitOutline className="text-[8px] md:text-[14px] xl:text-[14px]" />
                Leave Type
              </p>
              <div className="border border-[#8D99A5] rounded-lg p-2 md:p-4 xl:p-4 text-xs md:text-base xl:text-base text-[#8D99A5] pl-8">
                Casual Leave
              </div>
            </div>
          )}

          <div className="relative mt-4">
            <p className="absolute -top-2 left-4 bg-white px-2 text-[8px] md:text-xs xl:text-xs text-[#B3B3B3] flex items-center gap-1">
              <FaCalendarAlt className="text-[8px] md:text-[14px] xl:text-[14px]" />
              Requested on
            </p>
            <div className="border border-[#8D99A5] rounded-lg p-2 md:p-4 xl:p-4 text-xs md:text-base xl:text-base text-[#8D99A5] pl-8">
              14-06-2025
            </div>
          </div>

          <div className="relative mt-4">
            <p className="absolute -top-2 left-4 bg-white px-2 text-[8px] md:text-xs xl:text-xs text-[#B3B3B3] flex items-center gap-1">
              <GrNotes className="text-[8px] md:text-[14px] xl:text-[14px]" />
              Remarks / Description
            </p>
            <div className="border border-[#8D99A5] rounded-lg p-2 md:p-4 xl:p-4 text-xs md:text-base xl:text-base text-[#8D99A5] pl-8">
              Please approve my leave, Sir, Please !
            </div>
          </div>
        </div>

        {/* Buttons with Slide + Blur */}
        <div className="flex gap-6 mt-10 relative">
          {/* Overlay */}
          <div
            className={`absolute top-0 left-0 h-12 w-full rounded-lg flex items-center justify-center
              font-semibold text-white backdrop-blur-2xl border border-white/20 shadow-md
              transform transition-transform duration-700 ease-out
              ${
                isRejected
                  ? "bg-[#F65244]/40 left-0 origin-left scale-x-100"
                  : isApproved
                  ? "bg-[#B6B158]/30 right-0 origin-right scale-x-100"
                  : "left-0 origin-left scale-x-0"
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
            onClick={() =>{
    if (!leaveItem) return;
    setActionData({ id: leaveItem.id, type: "rejected" });
    setStatusMap((prev) => ({
      ...prev,
      [leaveItem.id]: "rejected",
    }));
  }}
            className={`flex-1 h-10 md:h-12 xl:h-12 rounded-md sm:rounded-lg text-white font-semibold transition-all duration-500
              ${
                isApproved || isRejected
                  ? "opacity-0 pointer-events-none"
                  : "bg-[#F65244] opacity-100"
              }`}
          >
            <RxCrossCircled className="inline mr-2" /> Reject
          </button>

          {/* Approve Button */}
          <button
            onClick={() =>{
    if (!leaveItem) return;
    setActionData({ id: leaveItem.id, type: "approved" });
    setStatusMap((prev) => ({
      ...prev,
      [leaveItem.id]: "approved",
    }));
  }}
            className={`flex-1 h-10 md:h-12 xl:h-12 rounded-md sm:rounded-lg text-white font-semibold transition-all duration-500
              ${
                isApproved || isRejected
                  ? "opacity-0 pointer-events-none"
                  : "bg-[#B6B158] opacity-100"
              }`}
          >
            <MdOutlineCheckCircle className="inline mr-2" /> Approve
          </button>
        </div>
      </div>
    </div>
  );
}
