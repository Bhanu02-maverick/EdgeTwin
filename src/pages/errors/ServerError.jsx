export default function ServerError() {
  return (
    <div className="glass-panel rounded-lg p-8 text-center">
      <p className="text-sm uppercase tracking-[0.25em] text-red-300">500</p>
      <h1 className="mt-4 text-3xl font-semibold text-white">Backend service unavailable</h1>
      <p className="mt-3 text-slate-400">EdgeTwin is using frontend-safe fallback data until services recover.</p>
    </div>
  );
}
