/**
 * The public address of the site, without a trailing slash. A valid NEXT_PUBLIC_SITE_URL wins; otherwise it is read from
 * the current request's host, so links in messages, the sitemap and the robots file are right even before the
 * setting is added. Outside a request (scripts, tests) it falls back to localhost.
 */
function publicOrigin(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if ((url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password) {
      return url.origin;
    }
  } catch {
    // Try the next source if this address is malformed.
  }
}

export async function siteUrl(): Promise<string> {
  const configured = publicOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  if (configured) return configured;
  try {
    const { headers } = await import("next/headers");
    const h = await headers();
    const host = h.get("x-forwarded-host") ?? h.get("host");
    if (host) {
      const protocol = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
      const origin = publicOrigin(`${protocol}://${host}`);
      if (origin) return origin;
    }
  } catch {
    // not inside a request (script or test)
  }
  return "http://localhost:3000";
}
