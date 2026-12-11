import "./strict.css";

import { App, createAppRuntime } from "@pages/root";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const runtime = createAppRuntime({
  baseUrl: "https://mu-tracker.fly.dev",
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App runtime={runtime} />
  </StrictMode>,
);
