import { ApiUnavailableError, serverApi } from "@/lib/api/server";
import type { User } from "@/lib/api/types";

export async function getCurrentUser(): Promise<User | undefined> {
  const api = await serverApi();
  const { data, response } = await api.GET("/me");
  if (response.status === 401) {
    return undefined;
  }
  if (!data) {
    throw new ApiUnavailableError(response.status);
  }
  return data;
}
