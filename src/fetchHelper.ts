const BASE_URL = process.env.API_URL;

type ApiConfig = {
  data?: unknown;
  headers?: Record<string, string>;
  method?: "GET" | "POST" | "PATCH" | "DELETE";
};

export const apiClient = async <T = unknown>(
  endpoint: string,
  config: ApiConfig = {},
): Promise<T> => {
  const { data, headers } = config;

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: config.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    credentials: "include",
    body: data ? JSON.stringify(data) : undefined,
  });

  let responseData: any = null;

  try {
    responseData = await response.json();
  } catch (error) {
    console.log(error);
  }

  if (!response.ok) {
    throw new Error(
      responseData?.message || response.statusText || "Something went wrong",
    );
  }

  return responseData as T;
};


// Eden Treaty Method
/*
import { treaty } from "@elysiajs/eden";
import type { Api } from "../../../backend/src/index";

const BASE_URL = process.env.API_URL;

export const api = treaty<Api>(BASE_URL, {
  fetch: {
    credentials: "include",
  },
});

export async function edenHandler<T, E = unknown>(
  promise: Promise<{ data: T | null; error: E }>,
): Promise<T> {
  const { data, error } = await promise;
  if (error) throw error;
  return data as T;
}
*/
