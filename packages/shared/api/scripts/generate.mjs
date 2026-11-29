import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { generateApi } from "swagger-typescript-api";

const output = fileURLToPath(new URL("../src/generated/", import.meta.url));

const swaggerUrl = process.env.SWAGGER_URL;

if (!swaggerUrl) {
  throw new Error("SWAGGER_URL is not defined");
}

const response = await fetch(swaggerUrl);

if (!response.ok) {
  throw new Error(`Failed to load Swagger: ${response.status}`);
}

const spec = await response.json();

const allowedTags = new Set(["read", "push"]);

for (const [path, methods] of Object.entries(spec.paths)) {
  for (const [method, operation] of Object.entries(methods)) {
    const allowed = operation.tags?.some((tag) => allowedTags.has(tag));

    if (!allowed || operation.security?.length) {
      delete methods[method];
      continue;
    }

    if (operation.operationId) {
      operation.operationId = operation.operationId
        .replace(/^ApiController_/, "")
        .replace(/^PushController_/, "");
    }
  }

  if (Object.keys(methods).length === 0) {
    delete spec.paths[path];
  }
}

await mkdir(output, { recursive: true });

await generateApi({
  spec,
  output,
  fileName: "tracker.generated.ts",

  httpClientType: "fetch",

  generateClient: true,
  generateResponses: true,
  generateRouteTypes: false,
  enumStyle: "union",

  defaultResponseAsSuccess: false,
  unwrapResponseData: false,

  extractRequestParams: true,

  sortTypes: true,
  sortRoutes: true,

  modular: false,
  cleanOutput: true,
});
