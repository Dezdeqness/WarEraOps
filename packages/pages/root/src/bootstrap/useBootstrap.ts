import { useEffect, useState } from "react";

import type { AppBootstrap } from "./bootstrap";
import type { BootstrapState } from "./types";

export function useBootstrap(bootstrap: AppBootstrap) {
  const [state, setState] = useState<BootstrapState>(() => ({
    status: bootstrap.isInitialized() ? "ready" : "idle",
    error: null,
  }));

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    if (bootstrap.isInitialized()) {
      setState({
        status: "ready",
        error: null,
      });

      return;
    }

    setState({
      status: "initializing",
      error: null,
    });

    void bootstrap
      .initialize()
      .then(() => {
        if (!active) {
          return;
        }

        setState({
          status: "ready",
          error: null,
        });
      })
      .catch((error: unknown) => {
        if (!active) {
          return;
        }

        setState({
          status: "error",
          error: error instanceof Error ? error : new Error(String(error)),
        });
      });

    return () => {
      active = false;
    };
  }, [bootstrap, attempt]);

  function retry(): void {
    setAttempt((value) => value + 1);
  }

  return {
    ...state,
    retry,
  };
}
