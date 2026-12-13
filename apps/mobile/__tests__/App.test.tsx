import { App, createAppRuntime } from "@pages/root";
import ReactTestRenderer from "react-test-renderer";

test("renders correctly", async () => {
  const runtime = createAppRuntime({
    appName: "Vanguard",
    baseUrl: "https://mu-tracker.fly.dev",
  });

  await ReactTestRenderer.act(async () => {
    ReactTestRenderer.create(<App runtime={runtime} />);
  });
});
