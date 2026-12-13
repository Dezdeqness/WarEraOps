import { type Access, cleanFeatures } from "@config/access";
import type { AccessResponse } from "@shared/api";

export function mapAccess(dto: AccessResponse): Access {
  return {
    role: dto.role,
    features: cleanFeatures(dto.features),
    mus: dto.mus,
    allMus: dto.allMus,
  };
}
