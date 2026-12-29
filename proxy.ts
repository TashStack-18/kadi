import { NextResponse, type NextRequest } from "next/server";

/**
 * The browser may only run scripts we sent with this page, and may only talk to this site.
 * So even if a bad script got in, it would not run, and could not send a paper anywhere.
 */
export function contentPolicy(nonce: string, dev = false): string {
  return [
    "default-src 'self'",
    // The photo reader is WebAssembly, which needs its own permission.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' 'wasm-unsafe-eval'${dev ? " 'unsafe-eval'" : ""}`,
    // Black boxes and doodles are placed with style attributes.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "connect-src 'self'",
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    ...(dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

export function proxy(request: NextRequest) {
  const policy = contentPolicy(btoa(crypto.randomUUID()), process.env.NODE_ENV === "development");
  const headers = new Headers(request.headers);
  headers.set("Content-Security-Policy", policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: "/((?!_next/static|_next/image|reader/|.well-known/|.*\\.(?:svg|png|ico|txt|xml|webmanifest)$).*)",
};
