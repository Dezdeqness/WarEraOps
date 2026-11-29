import type { MuListItem } from "@shared/api";

import type { MilitaryUnit } from "../model/types";

export function mapMilitaryUnit(dto: MuListItem): MilitaryUnit {
  return {
    id: dto.id,
    name: dto.name,
    avatar: dto.avatar,
    country: dto.country,
    members: dto.members,
    active: dto.active,
  };
}
