import { percent } from '../../utils/formatters.js';

export default function HealthMeter({ value = 0, label = 'Health Score' }) {
  const tone = value >= 80 ? 'bg-green-400' : value >= 60 ? 'bg-amber-400' : 'bg-red-500';
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-slate-400">{label}</span>
        <span className="font-semibold text-white">{percent(value)}</span>
      </div>
      <div className="h-3 rounded-full bg-white/10">
        <div className={`h-3 rounded-full ${tone}`} style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
    </div>
  );
}
