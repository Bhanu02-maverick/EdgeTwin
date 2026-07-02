import { FiX } from 'react-icons/fi';

export default function Modal({ open, title, children, footer, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 px-4">
      <section className="glass-panel w-full max-w-lg rounded-lg">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="font-semibold text-white">{title}</h2>
          <button className="focus-ring rounded p-2 text-slate-400 hover:text-white" onClick={onClose}>
            <FiX />
          </button>
        </div>
        <div className="p-5 text-sm text-slate-300">{children}</div>
        {footer && <div className="flex justify-end gap-3 border-t border-white/10 px-5 py-4">{footer}</div>}
      </section>
    </div>
  );
}
