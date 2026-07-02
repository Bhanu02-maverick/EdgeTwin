import { NavLink } from 'react-router-dom';
import { FiChevronLeft } from 'react-icons/fi';
import { navItems } from '../../constants/navigation.js';
import { cn } from '../../utils/formatters.js';
import { useAppState } from '../../context/AppStateContext.jsx';

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useAppState();

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 w-72 transform border-r border-white/10 bg-industrial-950/95 px-4 py-5 backdrop-blur-xl transition-transform lg:translate-x-0',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full',
      )}
    >
      <div className="flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary text-lg font-bold shadow-glow">ET</span>
          <span>
            <span className="block text-lg font-semibold text-white">EdgeTwin</span>
            <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Industrial AI</span>
          </span>
        </NavLink>
        <button className="focus-ring rounded p-2 text-slate-400 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <FiChevronLeft size={20} />
        </button>
      </div>
      <nav className="mt-8 space-y-1">
        {navItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition',
                isActive ? 'bg-primary text-white shadow-glow' : 'text-slate-300 hover:bg-white/8 hover:text-white',
              )
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="glass-panel mt-8 rounded-lg p-4">
        <p className="text-sm font-semibold text-white">System Readiness</p>
        <div className="mt-4 h-2 rounded-full bg-white/10">
          <div className="h-2 w-[87%] rounded-full bg-green-400" />
        </div>
        <p className="mt-3 text-xs text-slate-400">87% fleet confidence across active assets</p>
      </div>
    </aside>
  );
}
