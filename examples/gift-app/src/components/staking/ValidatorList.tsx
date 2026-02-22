import { useState, useMemo } from "react";
import type { Validator } from "starkzap";
import { useWalletStore } from "@shared/stores/wallet";
import { getValidatorsForNetwork } from "@shared/validators";
import { ValidatorCard } from "./ValidatorCard";

interface ValidatorListProps {
  onSelect: (key: string, validator: Validator) => void;
}

export function ValidatorList({ onSelect }: ValidatorListProps) {
  const { chainId } = useWalletStore();
  const [search, setSearch] = useState("");

  const validators = useMemo(() => getValidatorsForNetwork(chainId), [chainId]);

  const filtered = useMemo(() => {
    const entries = Object.entries(validators);
    if (!search.trim()) return entries;
    const lower = search.toLowerCase();
    return entries.filter(
      ([key, v]) =>
        v.name.toLowerCase().includes(lower) ||
        key.toLowerCase().includes(lower)
    );
  }, [validators, search]);

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search validators..."
        style={{
          width: "100%",
          padding: "10px 16px",
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-sm)",
          color: "var(--text)",
          fontSize: 14,
          marginBottom: 16,
        }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: 8,
          maxHeight: 400,
          overflowY: "auto",
        }}
      >
        {filtered.map(([key, validator]) => (
          <ValidatorCard
            key={key}
            name={key}
            validator={validator}
            onClick={() => onSelect(key, validator)}
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <p
          style={{
            color: "var(--text-muted)",
            textAlign: "center",
            padding: 24,
          }}
        >
          No validators found
        </p>
      )}
    </div>
  );
}
