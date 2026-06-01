import { Outlet } from "react-router-dom";
import Navbar from '../components/Navbar';

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 overflow-x-hidden">
      
      {/* 1. Mount your fully responsive, animated Navbar component here */}
      <Navbar />
      
      {/* 2. Main Content Area */}
      <main className="flex-grow w-full pt-20">
        <Outlet />
      </main>
      
    </div>
  );
}