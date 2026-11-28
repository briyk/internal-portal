import { mockDisabledResponse, mockIsEnabled, problem } from "@/mock-api/http";
import { servicesVisibleTo } from "@/mock-api/seed";
import { pageOfServices, readServiceQuery } from "@/mock-api/service-query";
import { currentMockUser } from "@/mock-api/session";

export async function GET(request: Request): Promise<Response> {
  if (!mockIsEnabled()) {
    return mockDisabledResponse();
  }
  const user = await currentMockUser();
  if (!user) {
    return problem(401, "UNAUTHENTICATED");
  }
  const query = readServiceQuery(new URL(request.url).searchParams);
  if (!query) {
    return problem(400, "VALIDATION_FAILED");
  }
  return Response.json(pageOfServices(servicesVisibleTo(user), query));
}
