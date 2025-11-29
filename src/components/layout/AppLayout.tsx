// src/components/layout/AppLayout.tsx (Tambahkan IsomerDialog)
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import FocusTimerModal from "../modules/FocusTimerModal";
import IsomerDialog from "../ui/IsomerDialog"; // 1. Import

export default function AppLayout() {
  return (
    <div className="flex h-screen w-full isomer-bg font-sans text-slate-800 selection:bg-yellow-300 selection:text-blue-900">
      <Sidebar />
      <main className="flex-1 h-full overflow-hidden flex flex-col relative">
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <Outlet />
        </div>
      </main>
      <FocusTimerModal />
      <IsomerDialog /> {/* 2. Pasang di sini */}
    </div>
  );
}