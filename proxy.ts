import type { NextRequest } from "next/server";
import { auth0 } from "@/lib/auth0";

// Mounts the Auth0 routes (/auth/login, /auth/logout, /auth/callback,
// /auth/profile) and keeps the session cookie rolling. Pages decide for
// themselves whether they need a session (see app/account/page.tsx).
export async function proxy(request: NextRequest) {
  return await auth0.middleware(request);
}

export const config = {
  matcher: [
    // Skip Next.js internals and static files (images, icons, share image).
    "/((?!_next/static|_next/image|favicon.ico|icon.jpg|apple-icon.jpg|og.jpg|logo.jpg|sitemap.xml|robots.txt).*)",
  ],
};
