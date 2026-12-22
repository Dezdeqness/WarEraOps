import type { StaticData } from "@shared/api";

import type { Country, GameData, Region } from "../model/types";

export function mapGameData(dto: StaticData): GameData {
  const countries: Record<string, Country> = {};
  for (const [id, country] of Object.entries(dto.countries)) {
    countries[id] = { id, name: country.name, code: country.code };
  }

  const regions: Record<string, Region> = {};
  for (const [id, region] of Object.entries(dto.regions)) {
    regions[id] = { id, name: region.name, country: region.country };
  }

  const tickPoints: Record<number, number> = {};
  for (const [tick, points] of Object.entries(dto.battle.tickPoints)) {
    tickPoints[Number(tick)] = points;
  }

  return {
    version: dto.version,
    countries,
    regions,
    round: { pointsToWin: dto.battle.pointsToWin, tickPoints },
  };
}
