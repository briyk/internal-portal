import { mockDisabledResponse, mockIsEnabled } from "@/mock-api/http";
import { endSession } from "@/mock-api/session";

export async function POST(request: Request): Promise<Response> {
  if (!mockIsEnabled()) {
    return mockDisabledResponse();
  }
  return new Response(null, {
    status: 204,
    headers: { "set-cookie": await endSession(request) },
  });
}
