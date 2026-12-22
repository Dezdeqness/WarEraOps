import type { AsyncState } from "@lib/store";

import type { BattlesSnapshot } from "../model/types";

export type BattlesState = AsyncState<BattlesSnapshot>;
