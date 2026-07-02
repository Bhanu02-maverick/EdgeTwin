export default function Breadcrumb({ pathname }) {
  const parts = pathname === '/' ? ['Dashboard'] : pathname.split('/').filter(Boolean).map((part) => part.replaceAll('-', ' '));
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500">
      <span>EdgeTwin</span>
      {parts.map((part) => (
        <span key={part} className="flex items-center gap-2">
          <span>/</span>
          <span className="capitalize text-slate-300">{part}</span>
        </span>
      ))}
    </div>
  );
}
