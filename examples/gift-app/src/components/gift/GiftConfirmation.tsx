import type { Token } from "starkzap";
import { TokenIcon } from "../common/TokenIcon";

interface GiftConfirmationProps {
  token: Token;
  amount: string;
  recipient: string;
  message: string;
  isSending: boolean;
  onConfirm: () => void;
  onBack: () => void;
}

export function GiftConfirmation({
  token,
  amount,
  recipient,
  message,
  isSending,
  onConfirm,
  onBack,
}: GiftConfirmationProps) {
  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
        Review your gift
      </h3>
      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-md)",
          padding: 24,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ color: "var(--text-muted)" }}>Token</span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <TokenIcon token={token} size={20} />
            <span style={{ fontWeight: 600 }}>{token.symbol}</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ color: "var(--text-muted)" }}>Amount</span>
          <span style={{ fontWeight: 600, fontSize: 18 }}>{amount}</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ color: "var(--text-muted)" }}>Recipient</span>
          <span style={{ fontFamily: "monospace", fontSize: 13 }}>
            {recipient.slice(0, 10)}...{recipient.slice(-6)}
          </span>
        </div>
        {message && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ color: "var(--text-muted)" }}>Message</span>
            <span style={{ fontSize: 14 }}>{message}</span>
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 24,
        }}
      >
        <button
          onClick={onBack}
          disabled={isSending}
          style={{
            flex: 1,
            padding: "14px 24px",
            background: "var(--bg-hover)",
            border: "1px solid var(--border)",
            color: "var(--text)",
            borderRadius: "var(--radius-md)",
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          Back
        </button>
        <button
          onClick={onConfirm}
          disabled={isSending}
          style={{
            flex: 2,
            padding: "14px 24px",
            background: "var(--primary)",
            color: "white",
            borderRadius: "var(--radius-md)",
            fontSize: 16,
            fontWeight: 600,
            opacity: isSending ? 0.7 : 1,
          }}
        >
          {isSending ? "Sending..." : "Send Gift"}
        </button>
      </div>
    </div>
  );
}
