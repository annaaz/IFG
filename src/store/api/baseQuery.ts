import {
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { DUMMYJSON_BASE_URL } from "@/lib/constants";
import { isWriteMethod, shouldSimulateFailure } from "@/lib/simulateFailure";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: DUMMYJSON_BASE_URL,
});

export const baseQueryWithSimulatedFailure: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const method =
    typeof args === "string" ? "GET" : (args.method ?? "GET");

  if (isWriteMethod(method) && shouldSimulateFailure()) {
    return {
      error: {
        status: 503,
        data: {
          message:
            "Simulated network failure (20% resilience test). The previous inventory state was restored.",
        },
      },
    };
  }

  return rawBaseQuery(args, api, extraOptions);
};
