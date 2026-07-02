import { cn, statusTone } from '../../utils/formatters.js';

export default function StatusBadge({ status }) {
  const tone = statusTone(status);
  const styles = {
    success: 'border-green-400/30 bg-green-400/10 text-green-200',
    warning: 'border-amber-400/30 bg-amber-400/10 text-amber-200',
    critical: 'border-red-400/30 bg-red-400/10 text-red-200',
    offline: 'border-slate-400/30 bg-slate-400/10 text-slate-300',
    info: 'border-blue-400/30 bg-blue-400/10 text-blue-200',
  };
  return <span className={cn('inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize', styles[tone])}>{status}</span>;
}
