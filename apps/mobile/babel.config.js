const path = require("node:path");

module.exports = {
  presets: [
    "module:@react-native/babel-preset",
    [
      "react-strict-dom/babel-preset",
      {
        platform: "native",
      },
    ],
  ],
  plugins: [
    [
      "module-resolver",
      {
        cwd: __dirname,
        alias: {
          "@": path.resolve(__dirname, "src"),
        },
      },
    ],
  ],
};
