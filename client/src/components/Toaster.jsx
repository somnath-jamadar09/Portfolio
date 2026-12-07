import React, { useEffect, useState } from 'react';
import { Check, Info, AlertCircle } from 'lucide-react';
import { eventBus } from '../context/PrefsContext';

export default function Toaster() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    return eventBus.on('toast', ({ message, tone = 'info', duration = 3000 }) => {
      const id = `${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    });
  }, []);

  if (!toasts.length) return null;

  return (
    <div className="toaster" aria-live="polite" aria-atomic="true">
      {toasts.map((t) => (
        <div key={t.id} className={`toast glass toast--${t.tone}`}>
          <span className="toast__icon" aria-hidden="true">
            {t.tone === 'success' ? (
              <Check className="w-4 h-4" />
            ) : t.tone === 'error' ? (
              <AlertCircle className="w-4 h-4" />
            ) : (
              <Info className="w-4 h-4" />
            )}
          </span>
          <span className="toast__text">{t.message}</span>
        </div>
      ))}
    </div>
  );
}
