import { createApiClient } from "../src";

const baseUrl = process.env.API_BASE_URL;

if (!baseUrl) {
  throw new Error("API_BASE_URL is not defined");
}

const api = createApiClient({
  baseUrl,
  customFetch: async (input, init) => {
    const start = performance.now();

    console.info(`[Request] ${init?.method ?? "GET"} ${input}`);

    const response = await fetch(input, init);

    console.info(`[Response] ${response.status} | ${Math.round(performance.now() - start)}ms`);

    return response;
  },
});

async function main() {
  const response = await api.v1.battles({
    signal: AbortSignal.timeout(10_000),
  });

  console.info("Status:", response.status);
  console.info("ETag:", response.headers.get("ETag"));
  console.info("Battles:", response.data.battles.length);
  console.info("Updated at:", response.data.updatedAt);

  console.dir(response.data.battles[0], {
    depth: null,
  });
}

main().catch((error: unknown) => {
  console.error("API request failed:", error);
  process.exitCode = 1;
});
