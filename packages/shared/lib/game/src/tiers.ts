import type { Tier } from "@shared/api";

import type { TierBlock } from "./types";

export const LOOT_TIERS = [6, 5, 4, 3, 2] as const satisfies readonly Tier[];

export type LootTier = (typeof LOOT_TIERS)[number];

export const TIER_NAME: Record<Tier, string> = {
  0: "None",
  1: "Common",
  2: "Uncommon",
  3: "Rare",
  4: "Epic",
  5: "Legendary",
  6: "Mythic",
};

export function getDamageForTier(blocks: readonly TierBlock[], tier: Tier): number | null {
  const block = blocks.find((one) => one.tier === tier);

  return block ? block.floor + 1 : null;
}
export const PRICE_JUMP_RATIO = 2;

export function getTierPriceJump(
  blocks: readonly TierBlock[],
  tier: Tier,
): { floor: number; nextUp: number } | null {
  const block = blocks.find((one) => one.tier === tier);
  const nextUp = block?.nextUp ?? null;

  if (!block || nextUp === null) {
    return null;
  }

  return nextUp >= block.floor * PRICE_JUMP_RATIO ? { floor: block.floor, nextUp } : null;
}
