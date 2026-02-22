import type { Token, ChainId } from "starkzap";

export type AuthStrategy = "cartridge" | "privy";

export interface Gift {
  id: string;
  token: Token;
  amount: string;
  recipient: string;
  message?: string;
  txHash: string;
  explorerUrl?: string;
  timestamp: number;
  status: "pending" | "confirmed" | "failed";
  chainId: string;
}

export interface NetworkConfig {
  name: string;
  chainId: ChainId;
  rpcUrl: string;
}
