import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { FiX } from 'react-icons/fi';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, tone = 'info') => {
    const id = crypto.randomUUID();
    setToasts((items) => [...items, { id, message, tone }]);
    window.setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 3600);
  }, []);

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 space-y-3">
        {toasts.map((toast) => (
          <div key={toast.id} className="glass-panel flex min-w-72 items-center gap-3 rounded-lg px-4 py-3 text-sm">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="flex-1 text-slate-100">{toast.message}</span>
            <button className="focus-ring rounded p-1 text-slate-400 hover:text-white" onClick={() => setToasts((items) => items.filter((item) => item.id !== toast.id))}>
              <FiX />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
