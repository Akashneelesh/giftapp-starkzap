import { useGiftsStore } from "@shared/stores/gifts";

export function RecentGifts() {
  const { getRecentGifts } = useGiftsStore();
  const gifts = getRecentGifts(5);

  if (gifts.length === 0) {
    return (
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
          Recent Gifts
        </h2>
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
          No gifts sent yet. Send your first gift!
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
        Recent Gifts
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {gifts.map((gift) => (
          <div
            key={gift.id}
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
              <span style={{ fontWeight: 600 }}>
                {gift.amount} {gift.token.symbol}
              </span>
              <span style={{ color: "var(--text-muted)", margin: "0 8px" }}>
                to
              </span>
              <span style={{ fontFamily: "monospace", fontSize: 13 }}>
                {gift.recipient.slice(0, 8)}...{gift.recipient.slice(-4)}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  fontSize: 12,
                  padding: "3px 8px",
                  borderRadius: "var(--radius-sm)",
                  background:
                    gift.status === "confirmed"
                      ? "var(--success-bg)"
                      : gift.status === "failed"
                        ? "var(--error-bg)"
                        : "var(--primary-bg)",
                  color:
                    gift.status === "confirmed"
                      ? "var(--success)"
                      : gift.status === "failed"
                        ? "var(--error)"
                        : "var(--primary)",
                }}
              >
                {gift.status}
              </span>
              {gift.explorerUrl && (
                <a
                  href={gift.explorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 12 }}
                >
                  View
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
