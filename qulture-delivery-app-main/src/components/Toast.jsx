import { CheckCircle, AlertCircle, X } from 'lucide-react';
import './styles/Toast.css';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
};

export default function Toast({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || icons.success;
        return (
          <div
            key={toast.id}
            className={`toast toast--${toast.type}`}
          >
            <Icon size={18} className="toast__icon" />
            <span className="toast__message">{toast.message}</span>
            <button
              className="toast__dismiss"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
