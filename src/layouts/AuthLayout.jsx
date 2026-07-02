import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <main className="grid min-h-screen grid-cols-1 bg-industrial-950 text-white lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative flex min-h-[45vh] items-center overflow-hidden border-r border-white/10 px-6 py-10 sm:px-12">
        <div className="absolute inset-0 bg-[linear-gradient(130deg,rgba(37,99,235,0.26),transparent_42%),radial-gradient(circle_at_70%_30%,rgba(16,185,129,0.18),transparent_24rem)]" />
        <div className="relative max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-200">EdgeTwin</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-6xl">
            AI Powered Predictive Maintenance for Industrial Machinery
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300">
            Enterprise monitoring, digital twin visualization, and AI-assisted maintenance intelligence for Industry 4.0 teams.
          </p>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {['Predict', 'Prevent', 'Optimize'].map((item) => (
              <div key={item} className="glass-panel rounded-lg px-4 py-5 text-center text-sm font-semibold text-slate-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="flex items-center justify-center px-5 py-10">
        <Outlet />
      </section>
    </main>
  );
}
