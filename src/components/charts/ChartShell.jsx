export default function ChartShell({ title, children, action }) {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-semibold text-white">{title}</h2>
        {action}
      </div>
      <div className="h-72">{children}</div>
    </section>
  );
}
