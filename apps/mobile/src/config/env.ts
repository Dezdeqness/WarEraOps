import Config from "react-native-config";

const apiBaseUrl = Config.API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error("API_BASE_URL is not defined");
}

export const env = {
  apiBaseUrl,
} as const;
