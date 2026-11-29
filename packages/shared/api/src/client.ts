import { Api } from "./generated/tracker.generated";

export interface ApiClientOptions {
  baseUrl: string;
  customFetch?: typeof fetch;
}

export function createApiClient(options: ApiClientOptions): Api<unknown> {
  return new Api<unknown>({
    baseUrl: options.baseUrl,

    ...(options.customFetch ? { customFetch: options.customFetch } : {}),

    baseApiParams: {
      headers: {
        Accept: "application/json",
      },
    },
  });
}

export type ApiClient = ReturnType<typeof createApiClient>;
