import { App, createAppStore } from "@pages/root";
import { createApiClient } from "@shared/api";
import ReactTestRenderer from "react-test-renderer";

test("renders correctly", async () => {
  const api = createApiClient({
    baseUrl: "https://test.example.com",
    customFetch: jest.fn(
      async () =>
        new Response(JSON.stringify({ mus: [] }), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
        }),
    ),
  });

  const store = createAppStore(api);

  await ReactTestRenderer.act(async () => {
    ReactTestRenderer.create(<App store={store} />);
  });
});
