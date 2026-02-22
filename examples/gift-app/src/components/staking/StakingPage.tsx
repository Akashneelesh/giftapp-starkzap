import { useState } from "react";
import type { Validator } from "starkzap";
import { useStaking } from "@shared/hooks/useStaking";
import { ValidatorList } from "./ValidatorList";
import { StakeModal } from "./StakeModal";
import { PositionCard } from "./PositionCard";

export function StakingPage() {
  const {
    positions,
    validatorPools,
    isLoadingPools,
    fetchPools,
    refreshPositions,
  } = useStaking();

  const [selectedValidator, setSelectedValidator] = useState<{
    key: string;
    validator: Validator;
  } | null>(null);

  const positionList = Object.values(positions);

  const handleSelectValidator = async (key: string, validator: Validator) => {
    setSelectedValidator({ key, validator });
    try {
      await fetchPools(validator);
    } catch {
      // error handled in store
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>
          Staking
        </h1>
        <p style={{ color: "var(--text-muted)" }}>
          Stake your tokens with validators to earn yield
        </p>
      </div>

      {positionList.length > 0 && (
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <h2 style={{ fontSize: 18, fontWeight: 600 }}>Your Positions</h2>
            <button
              onClick={refreshPositions}
              style={{
                padding: "6px 14px",
                background: "var(--primary-bg)",
                color: "var(--primary)",
                borderRadius: "var(--radius-sm)",
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              Refresh
            </button>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 12,
            }}
          >
            {positionList.map((pos) => (
              <PositionCard key={pos.key} position={pos} />
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
          Browse Validators
        </h2>
        <ValidatorList onSelect={handleSelectValidator} />
      </div>

      {selectedValidator && (
        <StakeModal
          validatorKey={selectedValidator.key}
          validator={selectedValidator.validator}
          pools={validatorPools?.pools ?? []}
          isLoadingPools={isLoadingPools}
          onClose={() => setSelectedValidator(null)}
        />
      )}
    </div>
  );
}
