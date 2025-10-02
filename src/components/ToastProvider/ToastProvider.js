import React from 'react';

import useEscapeKey from '../../hooks/use-escape-key';

export const ToastContext = React.createContext({toasts:[], addToast: () => {}, dismissToast: (_id) => {}});

export function ToastProvider({children}) {
  const [toasts, setToasts] = React.useState([]);
  const [toastId, setToastId] = React.useState(0);

  const addToast = ({variant='notify', message=''}) => {
    const nextToast = { id : toastId, variant: variant, message: message};
    setToastId((id) => id + 1);
    setToasts([...toasts, nextToast]);
  }

  const dismissToast = (id) => {
    setToasts(toasts.filter(toast => toast.id !== id))
  }

  const clearToasts = React.useCallback(() => setToasts([]), [setToasts])
  useEscapeKey(clearToasts)

  return <ToastContext value={{toasts, addToast, dismissToast}}>{children}</ToastContext>;
}

export default ToastProvider;
