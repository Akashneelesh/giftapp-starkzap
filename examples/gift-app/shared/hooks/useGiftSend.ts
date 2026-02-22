import { useState, useCallback } from "react";
import { Amount, fromAddress, type Token } from "starkzap";
import { useWalletStore } from "../stores/wallet";
import { useGiftsStore } from "../stores/gifts";
import { getExplorerUrl } from "../constants";
import type { Gift } from "../types";

interface SendGiftParams {
  token: Token;
  amount: string;
  recipient: string;
  message?: string;
}

export function useGiftSend() {
  const { wallet, chainId } = useWalletStore();
  const { addGift, updateGiftStatus } = useGiftsStore();
  const [isSending, setIsSending] = useState(false);
  const [lastTx, setLastTx] = useState<{
    hash: string;
    explorerUrl?: string;
  } | null>(null);

  const sendGift = useCallback(
    async ({ token, amount, recipient, message }: SendGiftParams) => {
      if (!wallet) throw new Error("Wallet not connected");

      setIsSending(true);
      setLastTx(null);

      const giftId = `gift_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

      try {
        const parsedAmount = Amount.parse(amount, token);
        const tx = await wallet.transfer(token, [
          { to: fromAddress(recipient), amount: parsedAmount },
        ]);

        const explorerUrl = getExplorerUrl(tx.hash, chainId);

        const gift: Gift = {
          id: giftId,
          token,
          amount,
          recipient,
          message,
          txHash: tx.hash,
          explorerUrl,
          timestamp: Date.now(),
          status: "pending",
          chainId: chainId.toLiteral(),
        };

        addGift(gift);
        setLastTx({ hash: tx.hash, explorerUrl });

        // Wait for confirmation in background
        tx.wait()
          .then(() => updateGiftStatus(giftId, "confirmed"))
          .catch(() => updateGiftStatus(giftId, "failed"));

        return { hash: tx.hash, explorerUrl };
      } finally {
        setIsSending(false);
      }
    },
    [wallet, chainId, addGift, updateGiftStatus]
  );

  return { sendGift, isSending, lastTx };
}
