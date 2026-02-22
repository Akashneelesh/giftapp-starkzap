import type { Token } from "starkzap";
import { useWalletStore } from "@shared/stores/wallet";
import { useBalances } from "@shared/hooks/useBalances";
import { getGiftableTokens } from "@shared/tokens";
import { TokenIcon } from "../common/TokenIcon";

interface TokenPickerProps {
  selected: Token | null;
  onSelect: (token: Token) => void;
}

export function TokenPicker({ selected, onSelect }: TokenPickerProps) {
  const { chainId } = useWalletStore();
  const { getBalance } = useBalances();
  const tokens = getGiftableTokens(chainId);

  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
        Choose a token to gift
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: 12,
        }}
      >
        {tokens.map((token) => {
          const balance = getBalance(token);
          const isSelected = selected?.address === token.address;
          return (
            <button
              key={token.address}
              onClick={() => onSelect(token)}
              style={{
                background: isSelected ? "var(--primary-bg)" : "var(--bg-card)",
                border: `2px solid ${isSelected ? "var(--primary)" : "var(--border)"}`,
                borderRadius: "var(--radius-md)",
                padding: 20,
                textAlign: "left",
                transition: "all 0.15s",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <TokenIcon token={token} size={28} />
                <span style={{ fontWeight: 600, color: "var(--text)" }}>
                  {token.symbol}
                </span>
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                {balance ? balance.toFormatted() : "0"}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
