export type ToastType = 'success' | 'error' | 'info';

export interface ToastNotification {
    id: number;
    type: ToastType;
    message: string;
    duration: number;
};

class ToastStore {
    toasts: ToastNotification[] = [];
    listeners = new Set<() => void>();
    globalId = 1;

    subscribe = (listener: () => void) => {
        this.listeners.add(listener);
        return () => {
            this.listeners.delete(listener);
        }
    }

    getSnapshot = () => {
        return this.toasts;
    }

    addToast(toast: Omit<ToastNotification, 'id'>){
        this.toasts = [{...toast, id: this.globalId++}, ...this.toasts];
        this.listeners.forEach(listener => listener());
    }

    removeToast(id: number){
        this.toasts = this.toasts.filter((toast) => toast.id != id);
        this.listeners.forEach(listener => listener());
    }
};

const toast = new ToastStore();

export {toast};