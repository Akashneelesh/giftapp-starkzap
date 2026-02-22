import { useState } from "react";
import type { Validator, Pool } from "starkzap";
import { useStaking } from "@shared/hooks/useStaking";

import { useBalances } from "@shared/hooks/useBalances";
import { TokenIcon } from "../common/TokenIcon";

interface StakeModalProps {
  validatorKey: string;
  validator: Validator;
  pools: Pool[];
  isLoadingPools: boolean;
  onClose: () => void;
}

export function StakeModal({
  validatorKey,
  validator,
  pools,
  isLoadingPools,
  onClose,
}: StakeModalProps) {
  const [selectedPool, setSelectedPool] = useState<Pool | null>(null);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { addPosition, stake, isStaking } = useStaking();

  const { getBalance } = useBalances();

  const handleStake = async () => {
    if (!selectedPool || !amount || parseFloat(amount) <= 0) {
      setError("Select a pool and enter an amount");
      return;
    }
    setError(null);

    try {
      await addPosition(validatorKey, validator, selectedPool);
      const key = `${validatorKey}:${selectedPool.token.address}`;
      await stake(key, amount);
      onClose();
    } catch (err) {
      setError(String(err));
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: 32,
          width: "100%",
          maxWidth: 440,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 24,
          }}
        >
          <h3 style={{ fontSize: 18, fontWeight: 600 }}>
            Stake with {validator.name}
          </h3>
          <button
            onClick={onClose}
            style={{
              background: "none",
              color: "var(--text-muted)",
              fontSize: 20,
            }}
          >
            &#10005;
          </button>
        </div>

        {isLoadingPools ? (
          <div style={{ textAlign: "center", padding: 32 }}>
            <span className="spinner" />
            <p style={{ color: "var(--text-muted)", marginTop: 12 }}>
              Loading pools...
            </p>
          </div>
        ) : pools.length === 0 ? (
          <p
            style={{
              color: "var(--text-muted)",
              textAlign: "center",
              padding: 24,
            }}
          >
            No pools available for this validator.
          </p>
        ) : (
          <>
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: "block",
                  fontSize: 13,
                  color: "var(--text-muted)",
                  marginBottom: 8,
                }}
              >
                Select Pool
              </label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {pools.map((pool, i) => {
                  const isSelected =
                    selectedPool?.poolContract === pool.poolContract;
                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedPool(pool)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "8px 16px",
                        background: isSelected
                          ? "var(--primary-bg)"
                          : "var(--bg-card)",
                        border: `1px solid ${isSelected ? "var(--primary)" : "var(--border)"}`,
                        borderRadius: "var(--radius-sm)",
                        color: "var(--text)",
                      }}
                    >
                      <TokenIcon token={pool.token} size={20} />
                      {pool.token.symbol}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedPool && (
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    color: "var(--text-muted)",
                    marginBottom: 8,
                  }}
                >
                  Amount
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => {
                      if (/^[0-9]*\.?[0-9]*$/.test(e.target.value))
                        setAmount(e.target.value);
                    }}
                    placeholder="0.0"
                    style={{
                      flex: 1,
                      padding: "10px 16px",
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-sm)",
                      color: "var(--text)",
                      fontSize: 16,
                    }}
                  />
                  <button
                    onClick={() => {
                      const bal = getBalance(selectedPool.token);
                      if (bal) setAmount(bal.toUnit());
                    }}
                    style={{
                      padding: "10px 16px",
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
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                    marginTop: 4,
                  }}
                >
                  Balance:{" "}
                  {getBalance(selectedPool.token)?.toFormatted() ?? "0"}
                </div>
              </div>
            )}
          </>
        )}

        {error && (
          <div
            style={{
              color: "var(--error)",
              fontSize: 13,
              marginBottom: 12,
            }}
          >
            {error}
          </div>
        )}

        <button
          onClick={handleStake}
          disabled={isStaking || !selectedPool || !amount}
          style={{
            width: "100%",
            padding: "14px 24px",
            background: "var(--primary)",
            color: "white",
            borderRadius: "var(--radius-md)",
            fontSize: 16,
            fontWeight: 600,
            opacity: isStaking || !selectedPool || !amount ? 0.7 : 1,
          }}
        >
          {isStaking ? "Staking..." : "Stake"}
        </button>
      </div>
    </div>
  );
}
