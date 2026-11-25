import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-20 right-4 z-50 flex flex-col gap-2 md:bottom-6 md:right-6"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto flex items-center gap-3 rounded-xl border border-neutral-200 bg-[#171717] px-4 py-3 text-sm font-medium text-white shadow-lg"
          >
            {toast.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />}
            {toast.type === 'info' && <Info className="h-4 w-4 shrink-0 text-[#FC8019]" />}
            {toast.type === 'error' && <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />}
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="ml-2 rounded p-0.5 text-neutral-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
