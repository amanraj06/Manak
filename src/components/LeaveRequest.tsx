import profile from "../assets/profile.svg";
import { RxCrossCircled } from "react-icons/rx";
import { MdOutlineCheckCircle } from "react-icons/md";
import { GiExitDoor } from "react-icons/gi";
import { useState } from "react";
import LeavePopup from "../components/LeavePopUp";
import RejectedPopUp from "../components/LeaveRejectPopUp";

export interface LeaveItem {
  id: number;
  name: string;
  role: string;
  type: "Leave" | "Half-Day";
  from: string;
  to: string;
  image: string;
}

const LeaveRequest = () => {
  const [isViewAllOpen, setIsViewAllOpen] = useState(false);
  const [isRejectedOpen, setIsRejectedOpen] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState<LeaveItem | null>(null);
  const [actionData, setActionData] = useState<{
  id: number;
  type: "rejected" | "approved";
} | null>(null);

  const [statusMap, setStatusMap] = useState<
    Record<number, "idle" | "rejected" | "approved">
  >({});

  const [leaveItems]= useState<LeaveItem[]>([
    { id: 1, name: "Ankit Kumar", role: "Project Analyst", type: "Leave", from: "10-06-2025", to: "10-06-2025", image: profile, },
    { id: 2, name: "Sai Teja", role: "Project Analyst", type: "Half-Day", from: "11-06-2025", to: "11-06-2025", image: "/dp4.svg", },
    { id: 3, name: "Rhea Agarwal", role: "Project Analyst", type: "Leave", from: "12-06-2025", to: "12-06-2025", image: "/dp.svg", },
    { id: 4, name: "Akahitha Baldia", role: "Project Analyst", type: "Leave", from: "13-06-2025", to: "13-06-2025", image: "/dp1.svg", },
    { id: 5, name: "Venkata Sumanth", role: "Project Analyst", type: "Leave", from: "14-06-2025", to: "14-06-2025", image: "/dp6.svg", },
    { id: 6, name: "Aadarsh Surya N...", role: "Project Analyst", type: "Leave", from: "15-06-2025", to: "15-06-2025", image: "/dp3.svg", },
  ]);

  return (
    <div className="bg-white shadow border rounded-xl w-full sm:w-76 xl:w-80 h-[350px] md:h-[460px] xl:h-[520px] flex flex-col relative p-3 sm:p-0">
      {/* Header */}
      <div className="p-4 sm:p-2">
        <h2 className="text-base sm:text-lg font-semibold flex items-center justify-start sm:justify-start gap-2 sm:px-6">
          <GiExitDoor className="text-2xl sm:text-3xl" />
          <span className="text-start md:text-sm xl:text-lg whitespace-nowrap">
            Leave / Half-Day <br className="hidden sm:block" />
            Requests
          </span>
        </h2>
      </div>

      {/* Scroll Area */}
      <div className="px-3 md:px-4 xl:px-4 overflow-y-hidden sm:overflow-y-auto flex-1 scrollbar-hide">
        {leaveItems.map((item) => {
          const status = statusMap[item.id] || "idle";

          return (
            <div key={item.id} className="mb-6 border-b pb-4">
              {/* User Info */}
              <div className="py-4 p-2 sm:p-3 mb-3 flex items-center gap-3 sm:gap-4"
              onClick={() => {
                setSelectedLeave(item);
                setIsRejectedOpen(true);
              }}>
                <img
                  src={item.image}
                  alt="profile"
                  className="w-10 md:w-8 xl:w-12 h-10 md:h-8 xl:h-12 rounded-full"
                />
                <div className="overflow-hidden">
                  <p className="font-semibold text-sm md:text-[12px] xl:text-base text-[#000000]  whitespace-nowrap truncate max-w-[180px]">
                    {item.name}
                  </p>
                  <p className="text-xs md:text-xs xl:text-sm text-[#999999] whitespace-nowrap">
                    {item.role}
                  </p>
                </div>
                <div
                  className={`ml-auto text-right rounded-lg px-2 md:px-1 xl:px-2 ${
                    item.type === "Leave" ? "bg-[#FFF9EA]" : "bg-[#F7F7FF]"
                  }`}
                >
                  <span
                    className={`text-xs md:text-xs xl:text-sm font-semibold ${
                      item.type === "Leave"
                        ? "text-[#B98500] "
                        : "text-[#0698AD] whitespace-nowrap"
                    }`}
                  >
                    {item.type}
                  </span>
                </div>
              </div>

              {/* Dates */}
              <div className="flex items-center gap-1 text-xs md:text-xs xl:text-sm text-gray-700 whitespace-nowrap">
                <p>
                  <span className="text-[#4D4D4D]">From</span> <br />
                  <span className="text-[#000000] font-bold">{item.from}</span>
                </p>
                <span className="flex justify-center w-full text-[#000000]">
                  -
                </span>
                <p>
                  <span className="text-[#4D4D4D]">To</span> <br />
                  <span className="text-[#000000] font-bold">{item.to}</span>
                </p>
              </div>

              {/* Buttons */}
              <div className="relative w-full flex flex-col md:flex-row gap-3 mt-3">
                {/* Reject */}
                {status !== "approved" && (
                  <div className="relative w-full md:flex-1 h-12 md:h-10 md:text-sm xl:text-base overflow-hidden rounded-lg">
                    <button
                      onClick={() => {
                        setSelectedLeave(item);
                        setActionData({ id: item.id, type: "rejected" });

                        if (status === "rejected") {
                          setIsRejectedOpen(true);
                        } else {
                          setStatusMap((prev) => ({
                            ...prev,
                            [item.id]: "rejected",
                          }));
                        }
                      }}
                      className={`absolute inset-0 z-10 transition-all duration-500
        text-white rounded-lg
        ${status === "rejected" ? "opacity-0" : "opacity-100 bg-[#F65244]"}`}
                    >
                      <RxCrossCircled className="inline mr-2 text-lg md:text-sm xl:text-base" />
                      {status === "rejected" ? "Rejected" : "Reject"}
                    </button>

                    {/* Sliding Blur Rejected Bar */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center
        font-semibold text-white
        bg-[#F65244]/30 backdrop-blur-2xl
        border border-white/20 shadow-md
        transform transition-all duration-[700ms] ease-out
        ${status === "rejected" ? "translate-x-0" : "-translate-x-full"}
        pointer-events-none`}
                    >
                      <RxCrossCircled className="mr-2" />
                      Rejected
                    </div>
                  </div>
                )}

                {/* Approve */}
                {status !== "rejected" && (
                  <div className="relative w-full md:flex-1 h-12 md:h-10 md:text-sm xl:text-base overflow-hidden rounded-lg">
                    {/* Original Approve Button */}
                    <button
                      onClick={() => {
                        setSelectedLeave(item);
                        setActionData({ id: item.id, type: "approved" });

                        if (status === "approved") {
                          setIsRejectedOpen(true);
                        } else {
                          setStatusMap((prev) => ({
                            ...prev,
                            [item.id]: "approved",
                          }));
                        }
                      }}
                      className={`absolute inset-0 z-10 transition-all duration-500
        text-white rounded-lg
        ${status === "approved" ? "opacity-0" : "opacity-100 bg-[#B6B158]"}`}
                    >
                      <MdOutlineCheckCircle className="inline mr-2 text-lg md:text-sm xl:text-base" />
                      {status === "approved" ? "Approved" : "Approve"}
                    </button>

                    {/* Sliding Blur Approved Bar */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center
        font-semibold text-white
        bg-[#B6B158]/30 backdrop-blur-2xl
        border border-white/20 shadow-md
        transform transition-all duration-[700ms] ease-out
        ${status === "approved" ? "translate-x-0" : "translate-x-full"}
        pointer-events-none`}
                    >
                      <MdOutlineCheckCircle className="mr-2" />
                      Approved
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Button */}
      <div className="md:p-3 xl:p-4 flex justify-center relative">
        <button
          onClick={() => setIsViewAllOpen(true)}
          className="hidden md:block text-[#666666] font-semibold md:px-10 xl:px-24 py-2 border border-[#999999] rounded-lg sm:w-auto md:whitespace-nowrap"
        >
          View all
        </button>

        {/* Mobile overlapping button */}
        <button
          onClick={() => setIsViewAllOpen(true)}
          className="md:hidden absolute -bottom-7 left-1/2 -translate-x-1/2 text-[#666666] bg-white border border-[#999999] rounded-full px-4 py-1 text-sm font-medium shadow"
        >
          View all
        </button>
      </div>

      {/* Modals */}
      <LeavePopup
        isOpen={isViewAllOpen}
        onClose={() => setIsViewAllOpen(false)}
        leaveData={leaveItems}
        statusMap={statusMap}
        setStatusMap={setStatusMap}
      />

      <RejectedPopUp
        isOpen={isRejectedOpen}
        onClose={() => setIsRejectedOpen(false)}
        leaveItem={selectedLeave}
        actionData={actionData}
        setActionData={setActionData}
        setStatusMap={setStatusMap}
      />
    </div>
  );
};

export default LeaveRequest;
