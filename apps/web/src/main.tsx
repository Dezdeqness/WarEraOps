import "./strict.css";

import { App, createAppStore } from "@pages/root";
import { createApiClient } from "@shared/api";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { env } from "@/config/env.ts";

const api = createApiClient({
  baseUrl: env.apiBaseUrl,
});

const store = createAppStore(api);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App store={store} />
  </StrictMode>,
);
