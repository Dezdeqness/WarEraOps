import type { Feature } from "./features";

export type Role = string;

export interface Access {
  role: Role;
  features: Feature[];
  mus: string[];
  allMus: boolean;
}

export const DEFAULT_ACCESS: Access = {
  role: "guest",
  features: ["battles.all"],
  mus: [],
  allMus: false,
};

export function isAllowed(access: Access, feature: Feature): boolean {
  return access.features.includes(feature);
}
