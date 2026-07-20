import { useState, useRef, useCallback } from 'react';

interface ToastState {
  status: boolean;
  message: string;
}

export const useToast = () => {
  const [toast, setToast] = useState<ToastState>({
    status: false,
    message: '',
  });

  const timerId = useRef<number | null>(null);

  const showToast = useCallback((message: string, duration: number = 1500) => {
    if (timerId.current) {
      clearTimeout(timerId.current);
      timerId.current = null;
    }

    setToast({ status: true, message });

    timerId.current = setTimeout(() => {
      setToast({ status: false, message: '' });
      timerId.current = null;
    }, duration);
  }, []);

  return {
    toast,
    showToast,
  };
};