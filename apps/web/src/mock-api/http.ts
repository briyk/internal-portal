import type { Problem, ProblemCode } from "@/lib/api/types";

const titles: Record<ProblemCode, string> = {
  VALIDATION_FAILED: "The request is not valid",
  INVALID_CREDENTIALS: "The username or password is incorrect",
  UNAUTHENTICATED: "Sign in to continue",
  FORBIDDEN: "You are not permitted to do this",
};

let productionWarningLogged = false;

export function problem(status: number, code: ProblemCode): Response {
  const body: Problem = {
    type: `https://internal-portal/problems/${code.toLowerCase()}`,
    title: titles[code],
    status,
    code,
  };
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/problem+json" },
  });
}

export function mockIsEnabled(): boolean {
  if (process.env.NODE_ENV !== "production") {
    return true;
  }
  if (process.env.PORTAL_ENABLE_MOCK_API !== "true") {
    return false;
  }
  if (!productionWarningLogged) {
    productionWarningLogged = true;
    console.warn(
      "PORTAL_ENABLE_MOCK_API is on in a production build: seeded users with a shared development password can sign in. Never use this outside local runs and CI.",
    );
  }
  return true;
}

export function mockDisabledResponse(): Response {
  return new Response(null, { status: 404 });
}
