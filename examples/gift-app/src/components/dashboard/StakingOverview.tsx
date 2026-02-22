import { useStakingStore } from "@shared/stores/staking";
import { useNavigate } from "react-router-dom";

export function StakingOverview() {
  const { positions } = useStakingStore();
  const navigate = useNavigate();
  const positionList = Object.values(positions);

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
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>Staking</h2>
        <button
          onClick={() => navigate("/staking")}
          style={{
            padding: "6px 16px",
            background: "var(--primary-bg)",
            color: "var(--primary)",
            borderRadius: "var(--radius-sm)",
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          Manage
        </button>
      </div>
      {positionList.length === 0 ? (
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            padding: 32,
            textAlign: "center",
            color: "var(--text-muted)",
          }}
        >
          No staking positions yet. Stake tokens to earn yield.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {positionList.map((pos) => (
            <div
              key={pos.key}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
                padding: "14px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span style={{ fontWeight: 600 }}>{pos.validator.name}</span>
                <span
                  style={{
                    color: "var(--text-muted)",
                    fontSize: 13,
                    marginLeft: 8,
                  }}
                >
                  {pos.token.symbol}
                </span>
              </div>
              <div style={{ textAlign: "right" }}>
                {pos.position ? (
                  <span style={{ fontWeight: 600 }}>
                    {pos.position.staked.toFormatted()}
                  </span>
                ) : pos.isLoading ? (
                  <span className="spinner" />
                ) : (
                  <span style={{ color: "var(--text-muted)" }}>--</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
