import { useCallback } from "react";
import { type Validator, type Pool } from "starkzap";
import { useWalletStore } from "../stores/wallet";
import { useStakingStore } from "../stores/staking";

export function useStaking() {
  const { wallet, sdk, chainId } = useWalletStore();
  const store = useStakingStore();

  const fetchPools = useCallback(
    async (validator: Validator) => {
      if (!sdk) throw new Error("SDK not initialized");
      return store.fetchValidatorPools(validator, sdk);
    },
    [sdk, store.fetchValidatorPools]
  );

  const addPosition = useCallback(
    async (validatorKey: string, validator: Validator, pool: Pool) => {
      if (!wallet) throw new Error("Wallet not connected");
      await store.addPosition(validatorKey, validator, pool, wallet, chainId);
    },
    [wallet, chainId, store.addPosition]
  );

  const stake = useCallback(
    async (key: string, amount: string) => {
      if (!wallet) throw new Error("Wallet not connected");
      return store.stake(key, wallet, amount);
    },
    [wallet, store.stake]
  );

  const claimRewards = useCallback(
    async (key: string) => {
      if (!wallet) throw new Error("Wallet not connected");
      return store.claimRewards(key, wallet);
    },
    [wallet, store.claimRewards]
  );

  const exitIntent = useCallback(
    async (key: string, amount: string) => {
      if (!wallet) throw new Error("Wallet not connected");
      return store.exitIntent(key, wallet, amount);
    },
    [wallet, store.exitIntent]
  );

  const exit = useCallback(
    async (key: string) => {
      if (!wallet) throw new Error("Wallet not connected");
      return store.exit(key, wallet);
    },
    [wallet, store.exit]
  );

  const refreshPositions = useCallback(async () => {
    if (!wallet) return;
    await store.loadAllPositions(wallet);
  }, [wallet, store.loadAllPositions]);

  return {
    positions: store.positions,
    validatorPools: store.validatorPools,
    isLoadingPools: store.isLoadingPools,
    isStaking: store.isStaking,
    isClaimingRewards: store.isClaimingRewards,
    isExiting: store.isExiting,
    fetchPools,
    addPosition,
    stake,
    claimRewards,
    exitIntent,
    exit,
    refreshPositions,
    clearValidatorPools: store.clearValidatorPools,
    removePosition: store.removePosition,
  };
}
