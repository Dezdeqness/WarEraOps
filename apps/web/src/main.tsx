import "./strict.css";

import { App, createAppRuntime } from "@pages/root";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { env } from "@/config/env.ts";

const runtime = createAppRuntime({
  appName: "Vanguard",
  baseUrl: env.apiBaseUrl,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App runtime={runtime} />
  </StrictMode>,
);
