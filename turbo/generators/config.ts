import { existsSync } from "node:fs";
import { join, relative } from "node:path";

import type { PlopTypes } from "@turbo/gen";

import { FSD_PACKAGES, type FsdPackageType } from "./fsd.config";

interface GeneratorAnswers {
  type: FsdPackageType;
  name: string;
  turbo: {
    paths: {
      root: string;
    };
  };
}

export default function generator(plop: PlopTypes.NodePlopAPI) {
  plop.setGenerator("fsd", {
    description: "Create an FSD workspace package",

    prompts: [
      {
        type: "list",
        name: "type",
        message: "Select FSD package type:",

        choices: Object.entries(FSD_PACKAGES).map(([value, config]) => ({
          name: config.label,
          value,
        })),
      },

      {
        type: "input",
        name: "name",
        message: "Package name:",

        validate: (value: string) => {
          if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value)) {
            return "Use kebab-case package names";
          }

          return true;
        },
      },
    ],

    actions: (data) => {
      const answers = data as GeneratorAnswers;
      const config = FSD_PACKAGES[answers.type];

      const root = answers.turbo.paths.root;

      const destination = join(root, config.directory, answers.name);

      if (existsSync(destination)) {
        throw new Error(`Package already exists: ${destination}`);
      }

      const tsconfigPath = relative(destination, join(root, "tsconfig.package.json")).replace(
        /\\/g,
        "/",
      );

      const templateData = {
        ...answers,
        scope: config.scope,
        packageName: `@${config.scope}/${answers.name}`,
        tsconfigPath,
      };

      return [
        {
          type: "addMany",
          destination,
          base: "templates/common",
          templateFiles: "templates/common/**/*.hbs",
          data: templateData,
          abortOnFail: true,
        },
        {
          type: "addMany",
          destination,
          base: `templates/${config.template}`,
          templateFiles: `templates/${config.template}/**/*.hbs`,
          data: templateData,
          abortOnFail: true,
        },
      ];
    },
  });
}
