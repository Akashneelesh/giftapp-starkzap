import { useEffect, useState } from "react";

interface GiftSuccessProps {
  txHash: string;
  explorerUrl?: string;
  onSendAnother: () => void;
}

function Confetti() {
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 2,
      color: ["#6366f1", "#22c55e", "#f59e0b", "#06b6d4", "#ec4899"][
        Math.floor(Math.random() * 5)
      ],
      size: 4 + Math.random() * 6,
    }))
  );

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 100,
        overflow: "hidden",
      }}
    >
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: -20,
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: p.size > 7 ? "50%" : "1px",
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
}

export function GiftSuccess({
  txHash,
  explorerUrl,
  onSendAnother,
}: GiftSuccessProps) {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "40px 0" }}>
      {showConfetti && <Confetti />}
      <div style={{ fontSize: 48, marginBottom: 16 }}>&#127873;</div>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
        Gift Sent!
      </h2>
      <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>
        Your gift is on its way. The recipient will receive it shortly.
      </p>
      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-md)",
          padding: 16,
          marginBottom: 24,
          display: "inline-block",
        }}
      >
        <span style={{ color: "var(--text-muted)", fontSize: 13 }}>
          Transaction:{" "}
        </span>
        <span style={{ fontFamily: "monospace", fontSize: 13 }}>
          {txHash.slice(0, 12)}...{txHash.slice(-8)}
        </span>
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        {explorerUrl && (
          <a
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "12px 24px",
              background: "var(--bg-hover)",
              border: "1px solid var(--border)",
              color: "var(--text)",
              borderRadius: "var(--radius-md)",
              fontSize: 15,
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            View on Explorer
          </a>
        )}
        <button
          onClick={onSendAnother}
          style={{
            padding: "12px 24px",
            background: "var(--primary)",
            color: "white",
            borderRadius: "var(--radius-md)",
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          Send Another
        </button>
      </div>
    </div>
  );
}
