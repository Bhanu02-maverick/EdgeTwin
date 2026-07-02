export default function SensorCard({ label, value, unit, icon: Icon, tone = 'blue' }) {
  const color = tone === 'red' ? 'text-red-200 bg-red-500/15' : tone === 'amber' ? 'text-amber-200 bg-amber-500/15' : 'text-blue-200 bg-blue-500/15';
  return (
    <div className="glass-panel rounded-lg p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-400">{label}</p>
        {Icon && <span className={`grid h-10 w-10 place-items-center rounded-lg ${color}`}><Icon /></span>}
      </div>
      <p className="mt-4 text-3xl font-semibold text-white">{value}<span className="ml-1 text-base text-slate-400">{unit}</span></p>
    </div>
  );
}
