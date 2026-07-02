import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-industrial-950 px-6 text-center text-white">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-blue-200">404</p>
        <h1 className="mt-4 text-4xl font-semibold">Page not found</h1>
        <Link className="mt-6 inline-block rounded-lg bg-primary px-5 py-3 text-sm font-semibold" to="/">Return to dashboard</Link>
      </div>
    </main>
  );
}
