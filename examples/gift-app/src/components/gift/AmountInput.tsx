import type { Token, Amount } from "starkzap";
import { TokenIcon } from "../common/TokenIcon";

interface AmountInputProps {
  token: Token;
  amount: string;
  balance: Amount | null;
  onChange: (amount: string) => void;
}

export function AmountInput({
  token,
  amount,
  balance,
  onChange,
}: AmountInputProps) {
  const handleMax = () => {
    if (balance) onChange(balance.toUnit());
  };

  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
        How much {token.symbol} to gift?
      </h3>
      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-md)",
          padding: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <TokenIcon token={token} size={24} />
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => {
              const val = e.target.value;
              if (/^[0-9]*\.?[0-9]*$/.test(val)) onChange(val);
            }}
            placeholder="0.0"
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              color: "var(--text)",
              fontSize: 28,
              fontWeight: 700,
            }}
          />
          <button
            onClick={handleMax}
            style={{
              padding: "6px 14px",
              background: "var(--primary-bg)",
              color: "var(--primary)",
              borderRadius: "var(--radius-sm)",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            Max
          </button>
        </div>
        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
          Balance: {balance ? balance.toFormatted() : "0"}
        </div>
      </div>
    </div>
  );
}
