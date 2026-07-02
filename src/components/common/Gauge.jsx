export default function Gauge({ value = 0, label = 'Gauge' }) {
  const clamped = Math.max(0, Math.min(100, value));
  const rotation = -90 + (clamped / 100) * 180;
  return (
    <div className="text-center">
      <div className="relative mx-auto h-28 w-56 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-56 rounded-full bg-white/10" />
        <div className="absolute inset-x-3 top-3 h-[12.5rem] rounded-full border-[28px] border-transparent border-t-green-400 border-l-amber-400 border-r-red-500" />
        <div className="absolute bottom-0 left-1/2 h-1 w-24 origin-left rounded-full bg-white" style={{ transform: `rotate(${rotation}deg)` }} />
      </div>
      <p className="mt-2 text-2xl font-semibold text-white">{clamped}%</p>
      <p className="text-sm text-slate-400">{label}</p>
    </div>
  );
}
