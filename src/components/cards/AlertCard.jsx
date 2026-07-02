import StatusBadge from '../common/StatusBadge.jsx';
import Button from '../common/Button.jsx';

export default function AlertCard({ alert, onResolve }) {
  return (
    <div className="glass-panel rounded-lg p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={alert.severity} />
            <p className="text-xs text-slate-500">{alert.time}</p>
          </div>
          <h3 className="mt-3 font-semibold text-white">{alert.title}</h3>
          <p className="mt-2 text-sm text-slate-400">{alert.description}</p>
        </div>
        <Button variant="secondary" onClick={() => onResolve?.(alert.id)}>Resolve</Button>
      </div>
    </div>
  );
}
