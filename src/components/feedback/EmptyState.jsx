import { FiInbox } from 'react-icons/fi';

export default function EmptyState({ title = 'No data available', detail = 'Connect the backend API or adjust filters.' }) {
  return (
    <div className="grid min-h-56 place-items-center rounded-lg border border-dashed border-white/15 bg-white/[0.03] p-8 text-center">
      <div>
        <FiInbox className="mx-auto text-3xl text-slate-500" />
        <h3 className="mt-3 font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm text-slate-400">{detail}</p>
      </div>
    </div>
  );
}
