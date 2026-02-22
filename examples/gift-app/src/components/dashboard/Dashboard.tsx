import { useAuth } from "@shared/hooks/useAuth";
import { useWalletStore } from "@shared/stores/wallet";
import { BalanceGrid } from "./BalanceGrid";
import { RecentGifts } from "./RecentGifts";
import { StakingOverview } from "./StakingOverview";

export function Dashboard() {
  const { isDeployed } = useAuth();
  const { deploy, isConnecting } = useWalletStore();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>
          Dashboard
        </h1>
        <p style={{ color: "var(--text-muted)" }}>Your crypto gifting hub</p>
      </div>

      {isDeployed === false && (
        <div
          style={{
            background: "var(--warning)",
            color: "#000",
            borderRadius: "var(--radius-md)",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontWeight: 600 }}>
            Your account needs to be deployed before you can send transactions.
          </span>
          <button
            onClick={deploy}
            disabled={isConnecting}
            style={{
              padding: "8px 20px",
              background: "#000",
              color: "#fff",
              borderRadius: "var(--radius-sm)",
              fontWeight: 600,
              fontSize: 14,
              opacity: isConnecting ? 0.7 : 1,
            }}
          >
            {isConnecting ? "Deploying..." : "Deploy Account"}
          </button>
        </div>
      )}

      <BalanceGrid />
      <RecentGifts />
      <StakingOverview />
    </div>
  );
}
