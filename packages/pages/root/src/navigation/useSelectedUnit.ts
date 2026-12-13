import { selectMilitaryUnits } from "@entities/mu";
import { selectSelectedMuId } from "@entities/preferences";
import { useEffect } from "react";

import { useAppActions } from "../actions";
import { useAppSelector } from "../store/hooks";

export interface SelectedUnit {
  name: string;
  avatar: string | null;
  members: number | null;
}

export function useSelectedUnit(): SelectedUnit | null {
  const { mu } = useAppActions();

  const selectedMuId = useAppSelector(selectSelectedMuId);
  const units = useAppSelector(selectMilitaryUnits);

  useEffect(() => {
    if (selectedMuId !== null) {
      mu.loadMuList();
    }
  }, [mu, selectedMuId]);

  if (selectedMuId === null) {
    return null;
  }

  const unit = units.find((item) => item.id === selectedMuId);

  return unit
    ? { name: unit.name, avatar: unit.avatar || null, members: unit.members }
    : { name: "", avatar: null, members: null };
}
