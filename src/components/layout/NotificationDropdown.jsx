import { FiBell } from 'react-icons/fi';

export default function NotificationDropdown({ alerts = [] }) {
  return (
    <div className="glass-panel absolute right-0 top-12 w-80 rounded-lg p-3">
      <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-sm font-semibold text-white">
        <FiBell />
        Notifications
      </div>
      <div className="mt-3 space-y-2">
        {alerts.slice(0, 4).map((alert) => (
          <div key={alert.id} className="rounded-lg bg-white/[0.04] p-3">
            <p className="text-sm font-medium text-white">{alert.title}</p>
            <p className="mt-1 text-xs text-slate-500">{alert.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
