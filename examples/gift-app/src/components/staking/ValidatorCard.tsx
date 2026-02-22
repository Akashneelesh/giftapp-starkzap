import type { Validator } from "starkzap";

interface ValidatorCardProps {
  name: string;
  validator: Validator;
  onClick: () => void;
}

export function ValidatorCard({
  name,
  validator,
  onClick,
}: ValidatorCardProps) {
  const logoUrl = validator.logoUrl?.toString();

  return (
    <button
      onClick={onClick}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-md)",
        padding: 16,
        textAlign: "left",
        display: "flex",
        alignItems: "center",
        gap: 12,
        width: "100%",
        transition: "border-color 0.15s",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = "var(--border-hover)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.borderColor = "var(--border)")
      }
    >
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={validator.name}
          width={36}
          height={36}
          style={{ borderRadius: "50%", objectFit: "cover" }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      ) : (
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "var(--bg-hover)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 600,
            color: "var(--text-muted)",
          }}
        >
          {validator.name.slice(0, 2)}
        </div>
      )}
      <div>
        <div style={{ fontWeight: 600, color: "var(--text)" }}>
          {validator.name}
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{name}</div>
      </div>
    </button>
  );
}
