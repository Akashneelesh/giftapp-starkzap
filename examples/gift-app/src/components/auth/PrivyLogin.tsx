import { useCallback, useEffect, useRef, useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { useAuth } from "@shared/hooks/useAuth";

export function PrivyLogin() {
  const { connect, isConnecting } = useAuth();
  const { login, authenticated, ready, getAccessToken } = usePrivy();
  const [error, setError] = useState<string | null>(null);
  const connectingRef = useRef(false);

  const onboardWithToken = useCallback(async () => {
    if (connectingRef.current) return;
    connectingRef.current = true;

    try {
      const accessToken = await getAccessToken();
      if (!accessToken) {
        throw new Error("Failed to get access token from Privy");
      }
      await connect("privy", accessToken);
    } catch (err) {
      setError(String(err));
      connectingRef.current = false;
    }
  }, [getAccessToken, connect]);

  // Auto-onboard if user is already authenticated (e.g. from a previous session)
  useEffect(() => {
    if (ready && authenticated) {
      onboardWithToken();
    }
  }, [ready, authenticated, onboardWithToken]);

  const handleLogin = () => {
    setError(null);
    if (authenticated) {
      // Already logged in with Privy, just fetch token and onboard
      onboardWithToken();
    } else {
      login({
        onComplete: () => {
          onboardWithToken();
        },
        onError: (err) => {
          setError(String(err));
        },
      });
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
      <h2 style={{ fontSize: 20, marginBottom: 8 }}>Email Login</h2>
      <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 24 }}>
        Sign in with your email via Privy. No crypto wallet needed.
      </p>
      <button
        onClick={handleLogin}
        disabled={isConnecting || !ready}
        style={{
          width: "100%",
          padding: "14px 24px",
          background: "var(--primary)",
          color: "white",
          borderRadius: "var(--radius-md)",
          fontSize: 16,
          fontWeight: 600,
          opacity: isConnecting || !ready ? 0.7 : 1,
        }}
      >
        {isConnecting ? "Connecting..." : "Connect with Email"}
      </button>
      {error && (
        <p style={{ color: "var(--error)", fontSize: 13, marginTop: 12 }}>
          {error}
        </p>
      )}
    </div>
  );
}
