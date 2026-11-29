import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import importPlugin from "eslint-plugin-import";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import unusedImports from "eslint-plugin-unused-imports";
import globals from "globals";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/coverage/**",
      "**/.turbo/**",
      "**/.gradle/**",
      "**/.logs/**",
      "**/android/**",
      "**/ios/**",
      "**/storybook-static/**",
      "**/*.generated.ts",
    ],
  },

  js.configs.recommended,

  ...tseslint.configs.recommended,

  {
    plugins: {
      import: importPlugin,
    },

    settings: {
      "import/resolver": {
        typescript: true,
        node: true,
      },
    },
  },

  {
    files: ["apps/**/*.{js,jsx,ts,tsx}", "packages/**/*.{js,jsx,ts,tsx}"],

    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["..", "../**"],
              message: "Use path aliases instead of parent relative imports.",
            },
          ],
        },
      ],
    },
  },

  {
    files: ["**/scripts/**/*.{js,mjs,cjs,ts,mts,cts}"],
    rules: {
      "no-restricted-imports": "off",
    },
  },

  {
    files: [
      "apps/**/*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}",
      "packages/**/*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}",
    ],

    rules: {
      "import/no-extraneous-dependencies": [
        "error",
        {
          devDependencies: false,
          optionalDependencies: false,
          peerDependencies: true,
          includeTypes: true,
          includeInternal: true,
        },
      ],
    },
  },

  {
    files: [
      "**/__tests__/**/*.{js,jsx,ts,tsx}",
      "**/*.test.{js,jsx,ts,tsx}",
      "**/*.spec.{js,jsx,ts,tsx}",
      "**/*.stories.{js,jsx,ts,tsx}",
      "**/*.config.{js,mjs,cjs,ts,mts,cts}",
      "**/*.config.*.{js,mjs,cjs,ts,mts,cts}",
      "**/.storybook/**/*.{js,jsx,ts,tsx,mjs,cjs}",
      "**/scripts/**/*.{js,mjs,cjs,ts,mts,cts}",
      "turbo/generators/**/*.ts",
    ],

    rules: {
      "import/no-extraneous-dependencies": [
        "error",
        {
          devDependencies: true,
          optionalDependencies: false,
          peerDependencies: true,
          includeTypes: true,
          includeInternal: true,
        },
      ],
    },
  },

  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx,mts,cts}"],

    languageOptions: {
      ecmaVersion: "latest",
    },

    plugins: {
      "unused-imports": unusedImports,
      "simple-import-sort": simpleImportSort,
    },

    rules: {
      "no-debugger": "error",
      "no-var": "error",
      "prefer-const": "error",

      eqeqeq: ["error", "always"],

      "no-console": [
        "warn",
        {
          allow: ["warn", "error", "info"],
        },
      ],

      "no-unused-vars": "off",

      "unused-imports/no-unused-imports": "error",

      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],

      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },

  {
    files: ["**/*.{ts,tsx,mts,cts}"],

    rules: {
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "warn",

      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          fixStyle: "separate-type-imports",
        },
      ],

      "@typescript-eslint/consistent-type-definitions": ["error", "interface"],

      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-expect-error": "allow-with-description",
          "ts-ignore": true,
          "ts-nocheck": true,
          minimumDescriptionLength: 10,
        },
      ],
    },
  },

  {
    files: ["**/*.{jsx,tsx}"],

    plugins: {
      react,
      "react-hooks": reactHooks,
    },

    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    settings: {
      react: {
        version: "detect",
      },
    },

    rules: {
      ...react.configs.recommended.rules,

      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "react/jsx-key": "error",
      "react/no-array-index-key": "warn",
      "react/self-closing-comp": "error",
      "react/no-unstable-nested-components": "warn",

      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
    },
  },

  {
    files: ["**/*.{ts,js}"],

    plugins: {
      "react-hooks": reactHooks,
    },

    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
    },
  },

  {
    files: ["apps/web/src/**/*.{js,jsx,ts,tsx}"],

    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },

  {
    files: ["apps/mobile/**/*.{js,jsx,ts,tsx}"],

    languageOptions: {
      globals: {
        ...globals["shared-node-browser"],
        __DEV__: "readonly",
        global: "readonly",
        require: "readonly",
      },
    },
  },

  {
    files: [
      "**/scripts/**/*.{js,mjs,cjs,ts,mts,cts}",
      "turbo/generators/**/*.ts",
      "**/*.config.{js,mjs,cjs,ts,mts,cts}",
      "**/*.config.*.{js,mjs,cjs,ts,mts,cts}",
    ],

    languageOptions: {
      globals: {
        ...globals.node,
      },
    },

    rules: {
      "no-console": "off",
      "@typescript-eslint/no-require-imports": "off",
    },
  },

  prettier,
];
