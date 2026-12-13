import type { Feature } from "@config/access";
import type { ReactNode } from "react";

import { useAllowed } from "./useAllowed";

interface GatedProps {
  feature: Feature;
  children: ReactNode;
  instead?: ReactNode;
}

export function Gated({ feature, children, instead = null }: GatedProps) {
  return <>{useAllowed(feature) ? children : instead}</>;
}
