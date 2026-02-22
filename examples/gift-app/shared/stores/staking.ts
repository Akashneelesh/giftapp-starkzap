import { create } from "zustand";
import {
  Amount,
  type Validator,
  type PoolMember,
  type Pool,
  type Token,
  type ChainId,
  type WalletInterface,
  type StarkSDK,
} from "starkzap";
import { getExplorerUrl } from "../constants";

export interface StakingPosition {
  key: string;
  validatorKey: string;
  validator: Validator;
  token: Token;
  pool: Pool;
  chainId: ChainId;
  position: PoolMember | null;
  isMember: boolean;
  isLoading: boolean;
}

export interface ValidatorPools {
  validator: Validator;
  pools: Pool[];
  isLoading: boolean;
}

interface StakingState {
  positions: Record<string, StakingPosition>;
  validatorPools: ValidatorPools | null;
  isLoadingPools: boolean;
  isStaking: boolean;
  isClaimingRewards: boolean;
  isExiting: boolean;

  fetchValidatorPools: (validator: Validator, sdk: StarkSDK) => Promise<Pool[]>;
  addPosition: (
    validatorKey: string,
    validator: Validator,
    pool: Pool,
    wallet: WalletInterface,
    chainId: ChainId
  ) => Promise<void>;
  removePosition: (key: string) => void;
  loadPosition: (key: string, wallet: WalletInterface) => Promise<void>;
  loadAllPositions: (wallet: WalletInterface) => Promise<void>;
  clearValidatorPools: () => void;
  stake: (
    key: string,
    wallet: WalletInterface,
    amount: string
  ) => Promise<{ hash: string; explorerUrl?: string }>;
  claimRewards: (
    key: string,
    wallet: WalletInterface
  ) => Promise<{ hash: string; explorerUrl?: string }>;
  exitIntent: (
    key: string,
    wallet: WalletInterface,
    amount: string
  ) => Promise<{ hash: string; explorerUrl?: string }>;
  exit: (
    key: string,
    wallet: WalletInterface
  ) => Promise<{ hash: string; explorerUrl?: string }>;
  clearStaking: () => void;
}

function makePositionKey(validatorKey: string, token: Token): string {
  return `${validatorKey}:${token.address}`;
}

export const useStakingStore = create<StakingState>((set, get) => ({
  positions: {},
  validatorPools: null,
  isLoadingPools: false,
  isStaking: false,
  isClaimingRewards: false,
  isExiting: false,

  fetchValidatorPools: async (validator, sdk) => {
    set({
      isLoadingPools: true,
      validatorPools: { validator, pools: [], isLoading: true },
    });

    try {
      const pools = await sdk.getStakerPools(validator.stakerAddress);
      set({
        validatorPools: { validator, pools, isLoading: false },
        isLoadingPools: false,
      });
      return pools;
    } catch {
      set({ validatorPools: null, isLoadingPools: false });
      throw new Error("Failed to fetch validator pools");
    }
  },

  clearValidatorPools: () => set({ validatorPools: null }),

  addPosition: async (validatorKey, validator, pool, wallet, chainId) => {
    const key = makePositionKey(validatorKey, pool.token);
    if (get().positions[key]) return;

    set((state) => ({
      positions: {
        ...state.positions,
        [key]: {
          key,
          validatorKey,
          validator,
          token: pool.token,
          pool,
          chainId,
          position: null,
          isMember: false,
          isLoading: true,
        },
      },
    }));

    await get().loadPosition(key, wallet);
  },

  removePosition: (key) => {
    set((state) => {
      const { [key]: _, ...rest } = state.positions;
      return { positions: rest };
    });
  },

  loadPosition: async (key, wallet) => {
    const positionData = get().positions[key];
    if (!positionData) return;

    set((state) => ({
      positions: {
        ...state.positions,
        [key]: { ...state.positions[key], isLoading: true },
      },
    }));

    try {
      const poolAddress = positionData.pool.poolContract;
      const [position, isMember] = await Promise.all([
        wallet.getPoolPosition(poolAddress),
        wallet.isPoolMember(poolAddress),
      ]);

      set((state) => ({
        positions: {
          ...state.positions,
          [key]: {
            ...state.positions[key],
            position,
            isMember,
            isLoading: false,
          },
        },
      }));
    } catch {
      set((state) => ({
        positions: {
          ...state.positions,
          [key]: {
            ...state.positions[key],
            position: null,
            isMember: false,
            isLoading: false,
          },
        },
      }));
    }
  },

  loadAllPositions: async (wallet) => {
    const { positions } = get();
    await Promise.all(
      Object.keys(positions).map((key) => get().loadPosition(key, wallet))
    );
  },

  stake: async (key, wallet, amountStr) => {
    const pos = get().positions[key];
    if (!pos) throw new Error("Position not found");

    set({ isStaking: true });
    try {
      const amount = Amount.parse(amountStr, pos.token);
      const tx = await wallet.enterPool(pos.pool.poolContract, amount);
      await tx.wait();
      await get().loadPosition(key, wallet);
      return {
        hash: tx.hash,
        explorerUrl: getExplorerUrl(tx.hash, pos.chainId),
      };
    } finally {
      set({ isStaking: false });
    }
  },

  claimRewards: async (key, wallet) => {
    const pos = get().positions[key];
    if (!pos) throw new Error("Position not found");

    set({ isClaimingRewards: true });
    try {
      const tx = await wallet.claimPoolRewards(pos.pool.poolContract);
      await tx.wait();
      await get().loadPosition(key, wallet);
      return {
        hash: tx.hash,
        explorerUrl: getExplorerUrl(tx.hash, pos.chainId),
      };
    } finally {
      set({ isClaimingRewards: false });
    }
  },

  exitIntent: async (key, wallet, amountStr) => {
    const pos = get().positions[key];
    if (!pos) throw new Error("Position not found");

    set({ isExiting: true });
    try {
      const amount = Amount.parse(amountStr, pos.token);
      const tx = await wallet.exitPoolIntent(pos.pool.poolContract, amount);
      await tx.wait();
      await get().loadPosition(key, wallet);
      return {
        hash: tx.hash,
        explorerUrl: getExplorerUrl(tx.hash, pos.chainId),
      };
    } finally {
      set({ isExiting: false });
    }
  },

  exit: async (key, wallet) => {
    const pos = get().positions[key];
    if (!pos) throw new Error("Position not found");

    set({ isExiting: true });
    try {
      const tx = await wallet.exitPool(pos.pool.poolContract);
      await tx.wait();
      await get().loadPosition(key, wallet);
      return {
        hash: tx.hash,
        explorerUrl: getExplorerUrl(tx.hash, pos.chainId),
      };
    } finally {
      set({ isExiting: false });
    }
  },

  clearStaking: () => set({ positions: {}, validatorPools: null }),
}));
