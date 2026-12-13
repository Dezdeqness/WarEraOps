import type { Feature } from "@config/access";
import { selectIsAllowed } from "@entities/access";

import { useAppSelector } from "../store/hooks";

export function useAllowed(feature: Feature): boolean {
  return useAppSelector((state) => selectIsAllowed(state, feature));
}
