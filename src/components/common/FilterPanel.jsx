export default function FilterPanel({ children }) {
  return (
    <div className="glass-panel mb-5 flex flex-col gap-3 rounded-lg p-4 md:flex-row md:items-center md:justify-between">
      {children}
    </div>
  );
}
