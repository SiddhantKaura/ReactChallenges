import { useSyncExternalStore } from "react";
import { toast, ToastNotification } from "./ToastStore";
import { Toast } from "./Toast";

export const ToastContainer = () => {
  const toasts = useSyncExternalStore(
    toast.subscribe,
    toast.getSnapshot,
    toast.getSnapshot,
  );

  const onHide = (id: number) => {
    toast.removeToast(id);
  };

  return (
    <>
      {toasts.map((toast: ToastNotification) => (
        <Toast key={toast.id} {...toast} onHide={onHide} />
      ))}
    </>
  );
};
