export default function Timeline({ items = [] }) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={`${item.title}-${index}`} className="relative border-l border-white/10 pl-5">
          <span className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-primary" />
          <p className="text-sm font-semibold text-white">{item.title}</p>
          <p className="mt-1 text-xs text-slate-500">{item.time}</p>
          <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
        </div>
      ))}
    </div>
  );
}
