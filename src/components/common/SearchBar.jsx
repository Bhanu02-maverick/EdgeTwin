import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ value, onChange, placeholder = 'Search' }) {
  return (
    <label className="flex min-w-0 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2 text-sm text-slate-400">
      <FiSearch />
      <input className="min-w-0 flex-1 bg-transparent text-slate-100 outline-none placeholder:text-slate-500" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    </label>
  );
}
