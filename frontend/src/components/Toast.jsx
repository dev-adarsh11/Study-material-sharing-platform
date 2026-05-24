import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

export default function Toast({ toasts, removeToast }) {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col space-y-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }) {
  const { message, type = 'success', duration = 4000 } = toast;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeConfig = {
    success: {
      bg: 'border-emerald-500/30 bg-slate-900/90 text-emerald-400',
      icon: <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />,
      bar: 'bg-emerald-500'
    },
    error: {
      bg: 'border-rose-500/30 bg-slate-900/90 text-rose-400',
      icon: <XCircle className="w-5 h-5 text-rose-400 shrink-0" />,
      bar: 'bg-rose-500'
    },
    info: {
      bg: 'border-indigo-500/30 bg-slate-900/90 text-indigo-400',
      icon: <Info className="w-5 h-5 text-indigo-400 shrink-0" />,
      bar: 'bg-indigo-500'
    }
  };

  const config = typeConfig[type] || typeConfig.success;

  return (
    <div
      className={`pointer-events-auto flex items-center justify-between border p-4 rounded-xl shadow-2xl backdrop-blur-md transition-all duration-300 transform translate-y-0 opacity-100 animate-slide-in ${config.bg}`}
    >
      <div className="flex items-center space-x-3">
        {config.icon}
        <p className="text-sm font-medium text-slate-200">{message}</p>
      </div>
      <button
        onClick={onClose}
        className="ml-4 text-slate-400 hover:text-slate-200 focus:outline-none transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
      
      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800 rounded-b-xl overflow-hidden">
        <div
          className={`h-full ${config.bar} animate-progress-bar`}
          style={{ animationDuration: `${duration}ms` }}
        />
      </div>
    </div>
  );
}
