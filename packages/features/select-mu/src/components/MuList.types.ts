import type { MilitaryUnit } from "@entities/mu";

export interface MuListProps {
  units: MilitaryUnit[];
  selectedMuId: string | null;
  onSelect: (muId: string) => void;
}
