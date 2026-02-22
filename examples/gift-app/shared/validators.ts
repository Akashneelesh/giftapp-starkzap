import {
  sepoliaValidators,
  mainnetValidators,
  type Validator,
  type ChainId,
} from "starkzap";

export function getValidatorsForNetwork(
  chainId: ChainId
): Record<string, Validator> {
  return chainId.isSepolia() ? sepoliaValidators : mainnetValidators;
}
