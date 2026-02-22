import { useState } from "react";
import { useAuth } from "@shared/hooks/useAuth";

export function CartridgeLogin() {
  const { connect, isConnecting } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const handleConnect = async () => {
    setError(null);
    try {
      await connect("cartridge");
    } catch (err) {
      setError(String(err));
    }
  };

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: 32,
        flex: 1,
        minWidth: 280,
      }}
    >
      <h2 style={{ fontSize: 20, marginBottom: 8 }}>Social Login</h2>
      <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 24 }}>
        Sign in with Google, Twitter, or passkeys via Cartridge Controller.
      </p>
      <button
        onClick={handleConnect}
        disabled={isConnecting}
        style={{
          width: "100%",
          padding: "14px 24px",
          background: "var(--primary)",
          color: "white",
          borderRadius: "var(--radius-md)",
          fontSize: 16,
          fontWeight: 600,
          opacity: isConnecting ? 0.7 : 1,
        }}
      >
        {isConnecting ? "Connecting..." : "Connect with Cartridge"}
      </button>
      {error && (
        <p style={{ color: "var(--error)", fontSize: 13, marginTop: 12 }}>
          {error}
        </p>
      )}
    </div>
  );
}
