import { useEffect, useRef } from "react";
import { ToastType } from "./ToastStore";

export const Toast = (props: {
  id: number;
  type: ToastType;
  message: string;
  duration: number;
  onHide: (id: number) => void;
}) => {
  const { id, type, message, duration, onHide } = props;
  const timeoutRef = useRef<any>(null);
  const durationRef = useRef(duration);
  const onHideRef = useRef(onHide);
  const bgStyle =
    type === "success" ? "lightgreen" : type === "error" ? "red" : "lightblue";

  const onClose = () => {
    onHideRef.current?.(id);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      onHideRef.current?.(id);
    }, durationRef.current);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [id]);

  return (
    <div style={{ background: bgStyle, color: "white" }}>
      {message} <button onClick={onClose}>Close</button>
    </div>
  );
};
