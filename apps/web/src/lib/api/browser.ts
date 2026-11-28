import createClient from "openapi-fetch";
import type { paths } from "./schema";

export const browserApi = createClient<paths>({
  baseUrl: "/api/v1",
  credentials: "same-origin",
});
