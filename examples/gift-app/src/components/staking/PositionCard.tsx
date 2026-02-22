import { useState } from "react";
import type { StakingPosition } from "@shared/stores/staking";
import { useStaking } from "@shared/hooks/useStaking";
import { TokenIcon } from "../common/TokenIcon";

interface PositionCardProps {
  position: StakingPosition;
}

export function PositionCard({ position: pos }: PositionCardProps) {
  const { claimRewards, exitIntent, exit, isClaimingRewards, isExiting } =
    useStaking();
  const [exitAmount, setExitAmount] = useState("");
  const [showExit, setShowExit] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClaim = async () => {
    setError(null);
    try {
      await claimRewards(pos.key);
    } catch (err) {
      setError(String(err));
    }
  };

  const handleExitIntent = async () => {
    if (!exitAmount || parseFloat(exitAmount) <= 0) return;
    setError(null);
    try {
      await exitIntent(pos.key, exitAmount);
      setShowExit(false);
      setExitAmount("");
    } catch (err) {
      setError(String(err));
    }
  };

  const handleExit = async () => {
    setError(null);
    try {
      await exit(pos.key);
    } catch (err) {
      setError(String(err));
    }
  };

  return (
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
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <TokenIcon token={pos.token} size={24} />
          <div>
            <div style={{ fontWeight: 600 }}>{pos.validator.name}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
              {pos.token.symbol}
            </div>
          </div>
        </div>
        {pos.isLoading && <span className="spinner" />}
      </div>

      {pos.position && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 14,
            }}
          >
            <span style={{ color: "var(--text-muted)" }}>Staked</span>
            <span style={{ fontWeight: 600 }}>
              {pos.position.staked.toFormatted()}
            </span>
          </div>
          {pos.position.rewards && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
              }}
            >
              <span style={{ color: "var(--text-muted)" }}>Rewards</span>
              <span style={{ fontWeight: 600, color: "var(--success)" }}>
                {pos.position.rewards.toFormatted()}
              </span>
            </div>
          )}
        </div>
      )}

      {error && (
        <div style={{ color: "var(--error)", fontSize: 13, marginBottom: 8 }}>
          {error}
        </div>
      )}

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {pos.isMember && (
          <button
            onClick={handleClaim}
            disabled={isClaimingRewards}
            style={{
              padding: "8px 16px",
              background: "var(--success-bg)",
              color: "var(--success)",
              borderRadius: "var(--radius-sm)",
              fontSize: 13,
              fontWeight: 600,
              opacity: isClaimingRewards ? 0.7 : 1,
            }}
          >
            {isClaimingRewards ? "Claiming..." : "Claim Rewards"}
          </button>
        )}
        {pos.isMember && !showExit && (
          <button
            onClick={() => setShowExit(true)}
            style={{
              padding: "8px 16px",
              background: "var(--bg-hover)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
              borderRadius: "var(--radius-sm)",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            Unstake
          </button>
        )}
        {showExit && (
          <div style={{ display: "flex", gap: 8, width: "100%", marginTop: 8 }}>
            <input
              type="text"
              inputMode="decimal"
              value={exitAmount}
              onChange={(e) => {
                if (/^[0-9]*\.?[0-9]*$/.test(e.target.value))
                  setExitAmount(e.target.value);
              }}
              placeholder="Amount to unstake"
              style={{
                flex: 1,
                padding: "8px 12px",
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-sm)",
                color: "var(--text)",
                fontSize: 14,
              }}
            />
            <button
              onClick={handleExitIntent}
              disabled={isExiting}
              style={{
                padding: "8px 16px",
                background: "var(--error-bg)",
                color: "var(--error)",
                borderRadius: "var(--radius-sm)",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {isExiting ? "..." : "Confirm"}
            </button>
            <button
              onClick={handleExit}
              disabled={isExiting}
              style={{
                padding: "8px 16px",
                background: "var(--bg-hover)",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
                borderRadius: "var(--radius-sm)",
                fontSize: 13,
              }}
            >
              Complete Exit
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
