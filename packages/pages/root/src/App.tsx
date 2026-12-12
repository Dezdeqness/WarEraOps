import { html } from "react-strict-dom";

import type { AppBootstrap } from "./bootstrap/bootstrap";
import type { AppRuntime } from "./bootstrap/runtime";
import { useBootstrap } from "./bootstrap/useBootstrap";
import { AppNavigation } from "./navigation";
import { AppProviders } from "./providers/AppProviders";

interface AppBootstrapGateProps {
  bootstrap: AppBootstrap;
}

function AppBootstrapGate({ bootstrap }: AppBootstrapGateProps) {
  const { status, error, retry } = useBootstrap(bootstrap);

  if (status === "idle" || status === "initializing") {
    return <html.div>Initializing application...</html.div>;
  }

  if (status === "error") {
    return (
      <html.div>
        <html.span>{error?.message}</html.span>

        <html.button onClick={retry}>Retry</html.button>
      </html.div>
    );
  }

  return <AppNavigation />;
}

interface AppProps {
  runtime: AppRuntime;
}

export function App({ runtime }: AppProps) {
  return (
    <AppProviders runtime={runtime}>
      <AppBootstrapGate bootstrap={runtime.bootstrap} />
    </AppProviders>
  );
}
