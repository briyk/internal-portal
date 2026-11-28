export function configuredBackendUrl(): string | undefined {
  const value = process.env.PORTAL_API_URL;
  if (!value) {
    return undefined;
  }
  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("PORTAL_API_URL must be an http or https URL");
  }
  return url.origin;
}

export function apiOrigin(): string {
  return (
    configuredBackendUrl() ?? `http://127.0.0.1:${process.env.PORT ?? "3000"}`
  );
}
