import { create } from "zustand";
import {
  type Token,
  type Amount,
  type ChainId,
  type WalletInterface,
} from "starkzap";
import { getGiftableTokens } from "../tokens";

interface BalancesState {
  balances: Map<string, Amount>;
  isLoading: boolean;
  lastUpdated: Date | null;

  fetchBalances: (wallet: WalletInterface, chainId: ChainId) => Promise<void>;
  getBalance: (token: Token) => Amount | null;
  clearBalances: () => void;
}

export const useBalancesStore = create<BalancesState>((set, get) => ({
  balances: new Map(),
  isLoading: false,
  lastUpdated: null,

  fetchBalances: async (wallet, chainId) => {
    set({ isLoading: true });

    const tokens = getGiftableTokens(chainId);
    const newBalances = new Map<string, Amount>();

    try {
      const results = await Promise.all(
        tokens.map(async (token) => {
          try {
            const balance = await wallet.balanceOf(token);
            return { address: token.address, balance };
          } catch {
            return null;
          }
        })
      );

      results.forEach((result) => {
        if (result) newBalances.set(result.address, result.balance);
      });

      set({ balances: newBalances, isLoading: false, lastUpdated: new Date() });
    } catch {
      set({ isLoading: false });
    }
  },

  getBalance: (token) => get().balances.get(token.address) ?? null,

  clearBalances: () => set({ balances: new Map(), lastUpdated: null }),
}));
