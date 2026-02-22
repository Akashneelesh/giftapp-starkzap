import { CartridgeLogin } from "./CartridgeLogin";
import { PrivyLogin } from "./PrivyLogin";

export function AuthScreen() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}>
          Gift Crypto
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: 18 }}>
          Send tokens as gifts and earn yield with staking
        </p>
      </div>
      <div
        style={{
          display: "flex",
          gap: 24,
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 700,
          width: "100%",
        }}
      >
        <CartridgeLogin />
        <PrivyLogin />
      </div>
    </div>
  );
}
