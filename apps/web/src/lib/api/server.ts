import createClient from "openapi-fetch";
import { cookies } from "next/headers";
import { apiOrigin } from "./origin";
import type { paths } from "./schema";

export class ApiUnavailableError extends Error {
  constructor(readonly status: number) {
    super(`The API responded with status ${status}`);
    this.name = "ApiUnavailableError";
  }
}

export async function serverApi() {
  const cookieStore = await cookies();

  return createClient<paths>({
    baseUrl: `${apiOrigin()}/api/v1`,
    headers: { cookie: cookieStore.toString() },
    cache: "no-store",
  });
}
