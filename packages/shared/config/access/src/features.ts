export const FEATURES = [
  "battles.all",
  "battles.mu",
  "battles.mine",
  "battle.details",
  "ranking.full",
  "pool.battle",
  "summary.make",
  "budgets.view",
  "budgets.edit",
  "player.pick",
  "player.any",
  "roster.view",
  "damage.view",
  "forecast.view",
  "mu.choose",
  "push.self",
  "push.manage",
  "admin.panel",
] as const;

export type Feature = (typeof FEATURES)[number];

export function isFeature(value: unknown): value is Feature {
  return typeof value === "string" && (FEATURES as readonly string[]).includes(value);
}

export function cleanFeatures(value: unknown): Feature[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return [...new Set(value.filter(isFeature))];
}
