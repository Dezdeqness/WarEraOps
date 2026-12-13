import type { Feature } from "@config/access";
import { isAllowed } from "@config/access";

import type { AccessState } from "./types";

interface State {
  access: AccessState;
}

export const selectAccess = (state: State) => state.access.data;

export const selectAccessStatus = (state: State) => state.access.status;

export const selectIsAllowed = (state: State, feature: Feature) =>
  isAllowed(state.access.data, feature);
