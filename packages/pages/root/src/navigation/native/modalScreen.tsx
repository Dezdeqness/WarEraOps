import type { RouteDefinition } from "@lib/navigation";
import type { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import type { ComponentType } from "react";

import { RouteModal } from "../modal/RouteModal";
import type { ModalVariant } from "../modal/types";
import { nativeNavigation } from "./nativeNavigation";

const modalScreenOptions: Record<ModalVariant, NativeStackNavigationOptions> = {
  sheet: {
    presentation: "formSheet",
    sheetAllowedDetents: [0.9],
    sheetInitialDetentIndex: 0,
    sheetGrabberVisible: true,
    sheetCornerRadius: 24,
    sheetExpandsWhenScrolledToEdge: false,
    contentStyle: {
      backgroundColor: "#0d1117",
    },
  },
  dialog: {
    presentation: "transparentModal",
    animation: "fade",
    contentStyle: {
      backgroundColor: "transparent",
    },
  },
};

interface ModalScreen {
  component: ComponentType;
  options: NativeStackNavigationOptions;
}

export function modalScreen(route: RouteDefinition, variant: ModalVariant): ModalScreen {
  function NativeModalScreen() {
    return (
      <RouteModal mobileVariant={variant} onClose={nativeNavigation.back}>
        <route.component />
      </RouteModal>
    );
  }

  return {
    component: NativeModalScreen,
    options: { ...modalScreenOptions[variant], title: route.title ?? "" },
  };
}
