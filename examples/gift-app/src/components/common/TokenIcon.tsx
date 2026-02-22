import type { Token } from "starkzap";

interface TokenIconProps {
  token: Token;
  size?: number;
}

export function TokenIcon({ token, size = 32 }: TokenIconProps) {
  const logoUrl = token.metadata?.logoUrl?.toString();

  if (!logoUrl) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: "var(--bg-hover)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: size * 0.4,
          fontWeight: 600,
          color: "var(--text-muted)",
        }}
      >
        {token.symbol.slice(0, 2)}
      </div>
    );
  }

  return (
    <img
      src={logoUrl}
      alt={token.symbol}
      width={size}
      height={size}
      style={{ borderRadius: "50%", objectFit: "cover" }}
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = "none";
      }}
    />
  );
}
