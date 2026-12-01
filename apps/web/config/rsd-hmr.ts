import type { Plugin } from "vite";

export function rsdHmr(): Plugin {
  return {
    name: "rsd-hmr",
    apply: "serve",

    handleHotUpdate({ file, server, modules }) {
      const normalizedFile = file.replace(/\\/g, "/");

      const isSourceFile = /\.[cm]?[jt]sx?$/.test(normalizedFile);

      const isWorkspaceFile =
        normalizedFile.includes("/packages/") || normalizedFile.includes("/apps/web/src/");

      if (!isSourceFile || !isWorkspaceFile) {
        return;
      }

      const cssModules = [...server.moduleGraph.idToModuleMap.values()].filter((module) => {
        return module.file?.endsWith(".css");
      });

      for (const module of cssModules) {
        server.moduleGraph.invalidateModule(module);
      }

      return [...new Set([...modules, ...cssModules])];
    },
  };
}
