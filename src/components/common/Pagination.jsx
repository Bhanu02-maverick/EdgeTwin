import Button from './Button.jsx';

export default function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-sm text-slate-400">
      <span>Page {page} of {totalPages}</span>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page === 1}>Previous</Button>
        <Button variant="secondary" onClick={() => onPageChange(Math.min(totalPages, page + 1))} disabled={page === totalPages}>Next</Button>
      </div>
    </div>
  );
}
