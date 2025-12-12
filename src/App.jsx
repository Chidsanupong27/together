import { Outlet } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F5F9]">
      <div className="max-w-7xl mx-auto py-8 px-4">
        <Outlet />
      </div>
    </div>
  );
}
