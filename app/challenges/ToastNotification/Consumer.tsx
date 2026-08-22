// Toast Notification System
/**
 * - A singleton ToastStore holds the global toast state, allowing any component
 *   to add or remove notifications without prop drilling.
 * - ToastContainer subscribes to the store with useSyncExternalStore and renders
 *   the current list of toast notifications.
 * - Each Toast receives its notification data plus an onHide callback.
 * - A Toast schedules its own auto-dismiss timer and calls onHide when its
 *   duration expires; the container then removes it from the store.
 * - Consumers can create notifications by calling toast.addToast(...).
 * - Consumers can manually dismiss the notification by clicking on close button.
 */

import { toast } from "./ToastStore";

export const Consumer = () => {
  const onSuccessbtnClick = () => {
    toast.addToast({ type: "success", message: "Hi", duration: 3000 });
  };
  const onErrorbtnClick = () => {
    toast.addToast({ type: "error", message: "Oops", duration: 3000 });
  };

  const onInfobtnClick = () => {
    toast.addToast({ type: "info", message: "Huh", duration: 3000 });
  };

  return (
    <>
      <button onClick={onSuccessbtnClick}>Click Me - Success</button>
      <button onClick={onErrorbtnClick}>Click Me - Error</button>
      <button onClick={onInfobtnClick}>Click Me - Info</button>
    </>
  );
};
