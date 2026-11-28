import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import type { User } from "@/lib/api/types";
import { mockUsers } from "./seed";

export const SESSION_COOKIE = "portal_session";

const SESSION_SECONDS = 8 * 60 * 60;

interface MockSession {
  userId: string;
  expiresAt: number;
}

const globalStore = globalThis as typeof globalThis & {
  portalMockSessions?: Map<string, MockSession>;
};
const sessions = (globalStore.portalMockSessions ??= new Map());

function cookieAttributes(request: Request): string {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `Path=/; HttpOnly; SameSite=Lax${secure}`;
}

export async function currentMockUser(): Promise<User | undefined> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const session = token ? sessions.get(token) : undefined;
  if (!token || !session) {
    return undefined;
  }
  if (session.expiresAt < Date.now()) {
    sessions.delete(token);
    return undefined;
  }
  return mockUsers.find((user) => user.id === session.userId);
}

export function startSession(request: Request, userId: string): string {
  const token = randomBytes(32).toString("base64url");
  sessions.set(token, {
    userId,
    expiresAt: Date.now() + SESSION_SECONDS * 1000,
  });
  return `${SESSION_COOKIE}=${token}; Max-Age=${SESSION_SECONDS}; ${cookieAttributes(request)}`;
}

export async function endSession(request: Request): Promise<string> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    sessions.delete(token);
  }
  return `${SESSION_COOKIE}=; Max-Age=0; ${cookieAttributes(request)}`;
}
