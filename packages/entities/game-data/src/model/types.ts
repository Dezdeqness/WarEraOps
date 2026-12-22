export interface Country {
  id: string;
  name: string;
  code: string;
}

export interface Region {
  id: string;
  name: string;
  country: string;
}

export interface RoundConfig {
  pointsToWin: number;
  tickPoints: Record<number, number>;
}

export interface GameData {
  version: string | null;
  countries: Record<string, Country>;
  regions: Record<string, Region>;
  round: RoundConfig | null;
}
