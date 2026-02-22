import { useState, useEffect } from "react";

interface ToastData {
  id: string;
  title: string;
  subtitle: string;
  explorerUrl?: string;
  status: "pending" | "success" | "error";
}

let addToastFn: ((toast: ToastData) => void) | null = null;
let updateToastFn: ((id: string, updates: Partial<ToastData>) => void) | null =
  null;

export function showToast(toast: Omit<ToastData, "id">) {
  const id = `toast_${Date.now()}`;
  addToastFn?.({ ...toast, id });
  return id;
}

export function updateToast(id: string, updates: Partial<ToastData>) {
  updateToastFn?.(id, updates);
}

export function TransactionToasts() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    addToastFn = (toast) => {
      setToasts((prev) => [...prev, toast]);
      if (toast.status !== "pending") {
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== toast.id));
        }, 5000);
      }
    };
    updateToastFn = (id, updates) => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
      );
      if (updates.status && updates.status !== "pending") {
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 5000);
      }
    };
    return () => {
      addToastFn = null;
      updateToastFn = null;
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 1000,
      }}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          style={{
            background: "var(--bg-card)",
            border: `1px solid ${toast.status === "success" ? "var(--success)" : toast.status === "error" ? "var(--error)" : "var(--border)"}`,
            borderRadius: "var(--radius-md)",
            padding: "12px 16px",
            minWidth: 280,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {toast.status === "pending" && <span className="spinner" />}
            {toast.status === "success" && (
              <span style={{ color: "var(--success)", fontSize: 18 }}>
                &#10003;
              </span>
            )}
            {toast.status === "error" && (
              <span style={{ color: "var(--error)", fontSize: 18 }}>
                &#10007;
              </span>
            )}
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{toast.title}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                {toast.subtitle}
              </div>
            </div>
          </div>
          {toast.explorerUrl && (
            <a
              href={toast.explorerUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 12, marginTop: 6, display: "block" }}
            >
              View on Explorer
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
