import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { FiAlertCircle, FiCheckCircle, FiX } from "react-icons/fi";

type ToastType = "success" | "error" | "info";

type Toast = {
  id: number;
  message: string;
  type: ToastType;
};

type ToastContextValue = {
  showToast: (message: string, type?: ToastType) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = "success") => {
      const id = Date.now();
      setToasts((current) => [...current, { id, message, type }]);
      window.setTimeout(() => removeToast(id), 3200);
    },
    [removeToast],
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-5 top-5 z-50 flex w-[min(380px,calc(100vw-40px))] flex-col gap-3">
        {toasts.map((toast) => {
          const Icon = toast.type === "error" ? FiAlertCircle : FiCheckCircle;
          return (
            <div
              className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-[0_18px_45px_rgba(15,23,42,0.12)]"
              key={toast.id}
            >
              <Icon
                className={[
                  "mt-0.5 h-5 w-5 shrink-0",
                  toast.type === "error" ? "text-rose-500" : "text-emerald-500",
                ].join(" ")}
              />
              <p className="min-w-0 flex-1 text-[14px] font-medium leading-5 text-gray-700">
                {toast.message}
              </p>
              <button
                aria-label="Dismiss notification"
                className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-50 hover:text-gray-700 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-100"
                onClick={() => removeToast(toast.id)}
                type="button"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
