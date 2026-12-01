import type { MilitaryUnit } from "@entities/mu";

export interface MuListProps {
  units: MilitaryUnit[];
  selectedMuId?: string;
  onSelect: (muId: string) => void;
}
