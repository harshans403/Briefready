import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  type: 'success' | 'error' | 'info';
  text: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const styles = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    error: 'border-rose-200 bg-rose-50 text-rose-900',
    info: 'border-blue-200 bg-blue-50 text-blue-900',
  }[toast.type];

  const Icon =
    toast.type === 'success'
      ? CheckCircle2
      : toast.type === 'error'
      ? AlertCircle
      : Info;

  const iconColor =
    toast.type === 'success'
      ? 'text-emerald-600'
      : toast.type === 'error'
      ? 'text-rose-600'
      : 'text-blue-600';

  return (
    <div
      className="fixed bottom-5 right-5 z-50 max-w-sm animate-fade-in-up"
      role="status"
      aria-live="polite"
    >
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 shadow-lg shadow-slate-900/10 ${styles}`}
      >
        <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
        <p className="text-sm font-medium">{toast.text}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="ml-1 rounded-lg p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
