import type { PropsWithChildren } from "react";

export type ModalVariant = "dialog" | "sheet";

export interface RouteModalProps extends PropsWithChildren {
  onClose: () => void;
  mobileVariant?: ModalVariant;
}
