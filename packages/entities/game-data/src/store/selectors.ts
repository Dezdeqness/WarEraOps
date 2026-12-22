import type { GameDataState } from "./types";

interface State {
  gameData: GameDataState;
}

export const selectGameData = (state: State) => state.gameData.data;

export const selectGameDataStatus = (state: State) => state.gameData.status;

export const selectGameDataError = (state: State) => state.gameData.error;

export const selectCountries = (state: State) => state.gameData.data.countries;

export const selectRegions = (state: State) => state.gameData.data.regions;

export const selectRoundConfig = (state: State) => state.gameData.data.round;

export const selectCountryName = (state: State, id: string) =>
  state.gameData.data.countries[id]?.name ?? id;

export const selectRegionName = (state: State, id: string) =>
  state.gameData.data.regions[id]?.name ?? id;
