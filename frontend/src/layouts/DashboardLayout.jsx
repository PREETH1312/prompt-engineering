import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function DashboardLayout() {
  return (
    <div className="flex bg-surface min-h-screen text-primary overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 ml-[288px] relative h-screen overflow-y-auto">
        <Topbar />
        <main className="pt-28 p-6 pb-20 max-w-[1600px] mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
