import { useState } from "react";
import type { Token } from "starkzap";
import { useBalances } from "@shared/hooks/useBalances";
import { useGiftSend } from "@shared/hooks/useGiftSend";
import { TokenPicker } from "./TokenPicker";
import { AmountInput } from "./AmountInput";
import { RecipientInput } from "./RecipientInput";
import { GiftConfirmation } from "./GiftConfirmation";
import { GiftSuccess } from "./GiftSuccess";

type Step = "token" | "amount" | "recipient" | "confirm" | "success";

export function SendGiftFlow() {
  const [step, setStep] = useState<Step>("token");
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [txResult, setTxResult] = useState<{
    hash: string;
    explorerUrl?: string;
  } | null>(null);

  const { getBalance } = useBalances();
  const { sendGift, isSending } = useGiftSend();

  const reset = () => {
    setStep("token");
    setSelectedToken(null);
    setAmount("");
    setRecipient("");
    setMessage("");
    setError(null);
    setTxResult(null);
  };

  const handleTokenSelect = (token: Token) => {
    setSelectedToken(token);
    setStep("amount");
  };

  const handleAmountNext = () => {
    if (!amount || parseFloat(amount) <= 0) {
      setError("Enter a valid amount");
      return;
    }
    setError(null);
    setStep("recipient");
  };

  const handleRecipientNext = () => {
    if (!recipient || !/^0x[0-9a-fA-F]{1,64}$/.test(recipient)) {
      setError("Enter a valid Starknet address");
      return;
    }
    setError(null);
    setStep("confirm");
  };

  const handleConfirm = async () => {
    if (!selectedToken) return;
    setError(null);

    try {
      const result = await sendGift({
        token: selectedToken,
        amount,
        recipient,
        message: message || undefined,
      });
      setTxResult(result);
      setStep("success");
    } catch (err) {
      setError(String(err));
    }
  };

  const balance = selectedToken ? getBalance(selectedToken) : null;

  return (
    <div style={{ maxWidth: 520 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>
        Send a Gift
      </h1>
      <p style={{ color: "var(--text-muted)", marginBottom: 32 }}>
        Choose a token, amount, and recipient
      </p>

      {/* Step indicators */}
      {step !== "success" && (
        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 32,
          }}
        >
          {(["token", "amount", "recipient", "confirm"] as const).map(
            (s, i) => (
              <div
                key={s}
                style={{
                  flex: 1,
                  height: 3,
                  borderRadius: 2,
                  background:
                    (
                      ["token", "amount", "recipient", "confirm"] as const
                    ).indexOf(step) >= i
                      ? "var(--primary)"
                      : "var(--border)",
                  transition: "background 0.2s",
                }}
              />
            )
          )}
        </div>
      )}

      {error && (
        <div
          style={{
            background: "var(--error-bg)",
            border: "1px solid var(--error)",
            borderRadius: "var(--radius-sm)",
            padding: "10px 16px",
            color: "var(--error)",
            fontSize: 14,
            marginBottom: 16,
          }}
        >
          {error}
        </div>
      )}

      {step === "token" && (
        <TokenPicker selected={selectedToken} onSelect={handleTokenSelect} />
      )}

      {step === "amount" && selectedToken && (
        <>
          <AmountInput
            token={selectedToken}
            amount={amount}
            balance={balance}
            onChange={setAmount}
          />
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <button
              onClick={() => setStep("token")}
              style={{
                flex: 1,
                padding: "12px 24px",
                background: "var(--bg-hover)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                borderRadius: "var(--radius-md)",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              Back
            </button>
            <button
              onClick={handleAmountNext}
              style={{
                flex: 2,
                padding: "12px 24px",
                background: "var(--primary)",
                color: "white",
                borderRadius: "var(--radius-md)",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              Next
            </button>
          </div>
        </>
      )}

      {step === "recipient" && (
        <>
          <RecipientInput
            recipient={recipient}
            onChange={setRecipient}
            message={message}
            onMessageChange={setMessage}
          />
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <button
              onClick={() => setStep("amount")}
              style={{
                flex: 1,
                padding: "12px 24px",
                background: "var(--bg-hover)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                borderRadius: "var(--radius-md)",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              Back
            </button>
            <button
              onClick={handleRecipientNext}
              style={{
                flex: 2,
                padding: "12px 24px",
                background: "var(--primary)",
                color: "white",
                borderRadius: "var(--radius-md)",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              Review Gift
            </button>
          </div>
        </>
      )}

      {step === "confirm" && selectedToken && (
        <GiftConfirmation
          token={selectedToken}
          amount={amount}
          recipient={recipient}
          message={message}
          isSending={isSending}
          onConfirm={handleConfirm}
          onBack={() => setStep("recipient")}
        />
      )}

      {step === "success" && txResult && (
        <GiftSuccess
          txHash={txResult.hash}
          explorerUrl={txResult.explorerUrl}
          onSendAnother={reset}
        />
      )}
    </div>
  );
}
