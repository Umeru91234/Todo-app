'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  onClose: () => void;
}

const Toast = ({ message, type, onClose }: ToastProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade in effect
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 10);

    // Auto dismiss after 5 seconds
    const dismissTimer = setTimeout(() => {
      handleClose();
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(dismissTimer);
    };
  }, []);

  const getToastStyle = () => {
    switch (type) {
      case 'success':
        return 'bg-green-500 text-white border-green-600';
      case 'error':
        return 'bg-red-500 text-white border-red-600';
      case 'warning':
        return 'bg-yellow-500 text-white border-yellow-600';
      case 'info':
        return 'bg-blue-500 text-white border-blue-600';
      default:
        return 'bg-gray-800 text-white border-gray-700';
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // Allow for fade-out animation
  };

  return createPortal(
    <div className={`fixed top-4 right-4 z-50 transform transition-transform duration-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
      <div className={`rounded-lg border p-4 shadow-lg max-w-sm ${getToastStyle()}`}>
        <div className="flex items-start justify-between">
          <p className="text-sm font-medium">{message}</p>
          <button
            onClick={handleClose}
            className="ml-4 text-white hover:text-white/80 focus:outline-none"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// Global toast state management
interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

const toastQueue: ToastMessage[] = [];
let toastCounter = 0;

const ToastContainer = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  useEffect(() => {
    // Listen for new toast messages
    const handleToastEvent = (e: CustomEvent) => {
      const { message, type } = e.detail;
      const id = `toast-${toastCounter++}`;

      toastQueue.push({ id, message, type });
      setToasts([...toastQueue]);
    };

    window.addEventListener('showToast' as any, handleToastEvent as any);
    return () => {
      window.removeEventListener('showToast' as any, handleToastEvent as any);
    };
  }, []);

  return (
    <>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </>
  );
};

// Toast utility functions
const showToast = (message: string, type: ToastType = 'info') => {
  const event = new CustomEvent('showToast', {
    detail: { message, type }
  });
  window.dispatchEvent(event);
};

export const toast = {
  success: (message: string) => showToast(message, 'success'),
  error: (message: string) => showToast(message, 'error'),
  info: (message: string) => showToast(message, 'info'),
  warning: (message: string) => showToast(message, 'warning'),
};

export { ToastContainer };