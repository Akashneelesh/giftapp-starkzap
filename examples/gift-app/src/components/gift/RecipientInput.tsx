interface RecipientInputProps {
  recipient: string;
  onChange: (recipient: string) => void;
  message: string;
  onMessageChange: (message: string) => void;
}

export function RecipientInput({
  recipient,
  onChange,
  message,
  onMessageChange,
}: RecipientInputProps) {
  const isValid = recipient === "" || /^0x[0-9a-fA-F]{1,64}$/.test(recipient);

  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
        Who are you gifting to?
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <label
            style={{
              display: "block",
              fontSize: 13,
              color: "var(--text-muted)",
              marginBottom: 6,
            }}
          >
            Starknet Address
          </label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => onChange(e.target.value)}
            placeholder="0x..."
            style={{
              width: "100%",
              padding: "12px 16px",
              background: "var(--bg-card)",
              border: `1px solid ${!isValid ? "var(--error)" : "var(--border)"}`,
              borderRadius: "var(--radius-sm)",
              color: "var(--text)",
              fontSize: 15,
              fontFamily: "monospace",
            }}
          />
          {!isValid && (
            <p style={{ color: "var(--error)", fontSize: 12, marginTop: 4 }}>
              Invalid Starknet address format
            </p>
          )}
        </div>
        <div>
          <label
            style={{
              display: "block",
              fontSize: 13,
              color: "var(--text-muted)",
              marginBottom: 6,
            }}
          >
            Gift Message (optional)
          </label>
          <input
            type="text"
            value={message}
            onChange={(e) => onMessageChange(e.target.value)}
            placeholder="Happy birthday!"
            maxLength={100}
            style={{
              width: "100%",
              padding: "12px 16px",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              color: "var(--text)",
              fontSize: 15,
            }}
          />
        </div>
      </div>
    </div>
  );
}
