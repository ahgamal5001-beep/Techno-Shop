import { useStore } from "../store/StoreContext";
import "./Toast.css";

function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite" key={toast.id}>
      {toast.text}
    </div>
  );
}

export default Toast;
