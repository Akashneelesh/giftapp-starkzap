import { useBalances } from "@shared/hooks/useBalances";
import { useWalletStore } from "@shared/stores/wallet";
import { getGiftableTokens } from "@shared/tokens";
import { TokenIcon } from "../common/TokenIcon";

export function BalanceGrid() {
  const { chainId } = useWalletStore();
  const { getBalance, isLoading } = useBalances();
  const tokens = getGiftableTokens(chainId);

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>Balances</h2>
        {isLoading && <span className="spinner" />}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 12,
        }}
      >
        {tokens.map((token) => {
          const balance = getBalance(token);
          return (
            <div
              key={token.address}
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
                  gap: 10,
                  marginBottom: 12,
                }}
              >
                <TokenIcon token={token} size={28} />
                <span style={{ fontWeight: 600 }}>{token.symbol}</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>
                {balance ? balance.toFormatted() : isLoading ? "..." : "0"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
