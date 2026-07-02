import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import Breadcrumb from '../components/layout/Breadcrumb.jsx';
import { useAppState } from '../context/AppStateContext.jsx';
import { useRealtimeUpdates } from '../hooks/useRealtimeUpdates.js';

export default function DashboardLayout() {
  const { sidebarOpen } = useAppState();
  const location = useLocation();
  useRealtimeUpdates();

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <Sidebar />
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" />}
      <div className="min-h-screen lg:pl-72">
        <Navbar />
        <main className="mx-auto w-full max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          <Breadcrumb pathname={location.pathname} />
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
