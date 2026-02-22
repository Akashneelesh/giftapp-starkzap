import { useEffect, useCallback, useRef } from "react";
import { useWalletStore } from "../stores/wallet";
import { useBalancesStore } from "../stores/balances";

const POLL_INTERVAL = 30_000;

export function useBalances() {
  const { wallet, chainId } = useWalletStore();
  const {
    balances,
    isLoading,
    lastUpdated,
    fetchBalances,
    getBalance,
    clearBalances,
  } = useBalancesStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const refresh = useCallback(() => {
    if (wallet) fetchBalances(wallet, chainId);
  }, [wallet, chainId, fetchBalances]);

  useEffect(() => {
    if (!wallet) {
      clearBalances();
      return;
    }

    refresh();
    intervalRef.current = setInterval(refresh, POLL_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [wallet, chainId, refresh, clearBalances]);

  return { balances, isLoading, lastUpdated, getBalance, refresh };
}
