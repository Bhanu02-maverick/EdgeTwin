import { FiBell, FiMenu, FiSearch, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useAppState } from '../../context/AppStateContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { setSidebarOpen } = useAppState();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-industrial-950/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button className="focus-ring rounded p-2 text-slate-300 lg:hidden" onClick={() => setSidebarOpen(true)}>
          <FiMenu size={22} />
        </button>
        <div className="hidden min-w-0 flex-1 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-slate-400 md:flex">
          <FiSearch />
          <input className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500" placeholder="Search machine, alert, report..." />
        </div>
        <button className="focus-ring relative rounded-lg border border-white/10 p-2.5 text-slate-300 transition hover:bg-white/10">
          <FiBell />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-500/20 text-sm font-semibold text-blue-100">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-white">{user?.name || 'Demo User'}</p>
            <p className="text-xs text-slate-400">{user?.role || 'Engineer'}</p>
          </div>
        </div>
        <button className="focus-ring rounded-lg border border-white/10 p-2.5 text-slate-300 transition hover:bg-red-500/15 hover:text-red-200" onClick={logout}>
          <FiLogOut />
        </button>
      </div>
    </header>
  );
}
