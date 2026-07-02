import { cn } from '../../utils/formatters.js';

export default function Button({ children, className, variant = 'primary', icon: Icon, ...props }) {
  const variants = {
    primary: 'bg-primary text-white hover:bg-blue-500',
    secondary: 'border border-white/10 bg-white/[0.06] text-slate-100 hover:bg-white/10',
    danger: 'bg-red-500 text-white hover:bg-red-400',
  };
  return (
    <button className={cn('focus-ring inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60', variants[variant], className)} {...props}>
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}
