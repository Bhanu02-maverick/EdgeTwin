import { percent } from '../../utils/formatters.js';

export default function CircularProgress({ value = 0, label }) {
  const angle = Math.min(value, 100) * 3.6;
  return (
    <div className="grid place-items-center text-center">
      <div className="grid h-28 w-28 place-items-center rounded-full" style={{ background: `conic-gradient(#2563EB ${angle}deg, rgba(255,255,255,0.1) 0deg)` }}>
        <div className="grid h-20 w-20 place-items-center rounded-full bg-industrial-900">
          <span className="text-xl font-semibold text-white">{percent(value)}</span>
        </div>
      </div>
      {label && <p className="mt-3 text-sm text-slate-400">{label}</p>}
    </div>
  );
}
