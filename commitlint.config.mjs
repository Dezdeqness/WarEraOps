export default {
  parserPreset: {
    parserOpts: {
      headerPattern: /^\[([A-Z]+)\](?:\[([A-Z0-9-]+)\])? (?!\[)(\S.*)$/,
      headerCorrespondence: ["type", "scope", "subject"],
    },
  },

  rules: {
    "type-enum": [
      2,
      "always",
      [
        "MVP",
        "FEATURE",
        "FIX",
        "HOTFIX",
        "REFACTOR",
        "PERF",
        "STYLE",
        "TEST",
        "DOCS",
        "BUILD",
        "CI",
        "CHORE",
        "REVERT",
        "WIP",
      ],
    ],
    "type-case": [2, "always", "upper-case"],
    "type-empty": [2, "never"],

    "scope-enum": [
      2,
      "always",
      [
        "BE",
        "FE",
        "WEB",
        "MOBILE",
        "ANDROID",
        "IOS",
        "SHARED",
        "UI",
        "ICONS",
        "STYLES",
        "ENTITIES",
        "FEATURES",
        "INFRA",
        "CORE",
        "API",
        "STORE",
        "I18N",
        "STORYBOOK",
        "TOOLING",
        "DEPS",
        "CONFIG",
      ],
    ],
    "scope-case": [2, "always", "upper-case"],

    "subject-empty": [2, "never"],

    "header-max-length": [2, "always", 120],
  },
};
