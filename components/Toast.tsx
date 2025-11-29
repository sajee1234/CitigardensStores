import React, { useEffect } from 'react';
import { CheckCircle2, XCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-24 right-6 z-50 animate-fade-in-left">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border backdrop-blur-md ${
        type === 'success' ? 'bg-earth-50/90 border-earth-200 text-earth-800' : 
        type === 'error' ? 'bg-red-50/90 border-red-200 text-red-800' :
        'bg-white/90 border-gray-200 text-gray-800'
      }`}>
        {type === 'success' && <CheckCircle2 className="h-5 w-5 text-earth-600" />}
        {type === 'error' && <XCircle className="h-5 w-5 text-red-600" />}
        <span className="font-medium text-sm">{message}</span>
        <button onClick={onClose} className="ml-2 hover:opacity-70">
            <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};