import { mockDisabledResponse, mockIsEnabled, problem } from "@/mock-api/http";
import { currentMockUser } from "@/mock-api/session";

export async function GET(): Promise<Response> {
  if (!mockIsEnabled()) {
    return mockDisabledResponse();
  }
  const user = await currentMockUser();
  return user ? Response.json(user) : problem(401, "UNAUTHENTICATED");
}
