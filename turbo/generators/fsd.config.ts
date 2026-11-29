export const FSD_PACKAGES = {
  page: {
    label: "Page",
    directory: "packages/pages",
    scope: "pages",
    template: "slice",
  },

  widget: {
    label: "Widget",
    directory: "packages/widgets",
    scope: "widgets",
    template: "slice",
  },

  feature: {
    label: "Feature",
    directory: "packages/features",
    scope: "features",
    template: "slice",
  },

  entity: {
    label: "Entity",
    directory: "packages/entities",
    scope: "entities",
    template: "slice",
  },

  ui: {
    label: "Shared UI",
    directory: "packages/shared/ui",
    scope: "ui",
    template: "ui",
  },

  lib: {
    label: "Shared Lib",
    directory: "packages/shared/lib",
    scope: "lib",
    template: "lib",
  },

  shared: {
    label: "Shared Package",
    directory: "packages/shared",
    scope: "shared",
    template: "lib",
  },

  config: {
    label: "Config",
    directory: "packages/shared/config",
    scope: "config",
    template: "lib",
  },
} as const;

export type FsdPackageType = keyof typeof FSD_PACKAGES;
