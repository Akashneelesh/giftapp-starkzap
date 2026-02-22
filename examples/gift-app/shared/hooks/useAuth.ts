import { useCallback } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { useWalletStore } from "../stores/wallet";
import type { AuthStrategy } from "../types";

export function useAuth() {
  const {
    wallet,
    authStrategy,
    isConnecting,
    isDeployed,
    chainId,
    connectCartridge,
    connectPrivy,
    disconnect: storeDisconnect,
    deploy,
  } = useWalletStore();
  const { logout } = usePrivy();

  const isConnected = wallet !== null;

  const availableStrategies: AuthStrategy[] = ["cartridge", "privy"];

  const connect = useCallback(
    async (strategy: AuthStrategy, accessToken?: string) => {
      if (strategy === "cartridge") {
        await connectCartridge();
      } else if (strategy === "privy") {
        if (!accessToken)
          throw new Error("Access token required for Privy login");
        await connectPrivy(accessToken);
      }
    },
    [connectCartridge, connectPrivy]
  );

  const disconnect = useCallback(async () => {
    try {
      await logout();
    } catch {
      // Privy session cleanup can fail silently
    }
    storeDisconnect();
  }, [storeDisconnect, logout]);

  return {
    wallet,
    isConnected,
    isConnecting,
    isDeployed,
    authStrategy,
    chainId,
    availableStrategies,
    connect,
    disconnect,
    deploy,
  };
}
