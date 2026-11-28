import type { LoginRequest } from "@/lib/api/types";
import { mockDisabledResponse, mockIsEnabled, problem } from "@/mock-api/http";
import { MOCK_DEVELOPMENT_PASSWORD, mockUsers } from "@/mock-api/seed";
import { startSession } from "@/mock-api/session";

function readCredentials(body: unknown): LoginRequest | undefined {
  if (typeof body !== "object" || body === null) {
    return undefined;
  }
  if (!("username" in body) || !("password" in body)) {
    return undefined;
  }
  const { username, password } = body;
  if (typeof username !== "string" || typeof password !== "string") {
    return undefined;
  }
  const trimmed = username.trim();
  if (trimmed.length === 0 || trimmed.length > 100) {
    return undefined;
  }
  if (password.length === 0 || password.length > 200) {
    return undefined;
  }
  return { username: trimmed, password };
}

export async function POST(request: Request): Promise<Response> {
  if (!mockIsEnabled()) {
    return mockDisabledResponse();
  }
  const body: unknown = await request.json().catch(() => undefined);
  const credentials = readCredentials(body);
  if (!credentials) {
    return problem(400, "VALIDATION_FAILED");
  }

  const user = mockUsers.find(
    (candidate) =>
      candidate.username.toLowerCase() === credentials.username.toLowerCase(),
  );
  if (!user || credentials.password !== MOCK_DEVELOPMENT_PASSWORD) {
    return problem(401, "INVALID_CREDENTIALS");
  }

  return Response.json(user, {
    headers: { "set-cookie": startSession(request, user.id) },
  });
}
