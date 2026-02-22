import {
  sepoliaTokens,
  mainnetTokens,
  type Token,
  type ChainId,
} from "starkzap";

export function getTokensForNetwork(chainId: ChainId): Token[] {
  return chainId.isSepolia()
    ? Object.values(sepoliaTokens)
    : Object.values(mainnetTokens);
}

export function getGiftableTokens(chainId: ChainId): Token[] {
  if (chainId.isSepolia()) {
    return [sepoliaTokens.ETH, sepoliaTokens.STRK, sepoliaTokens.USDC];
  }
  return [
    mainnetTokens.WBTC,
    mainnetTokens.ETH,
    mainnetTokens.STRK,
    mainnetTokens.USDC,
  ];
}
