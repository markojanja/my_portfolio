import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { auth } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const hasCookie = Boolean(getSessionCookie(request));

  if (request.nextUrl.pathname === "/login") {
    // The cookie can outlive its session, so ask the database here.
    // Trusting the cookie would loop between /login and /dashboard.
    const session = hasCookie
      ? await auth.api.getSession({ headers: request.headers })
      : null;

    return session
      ? NextResponse.redirect(new URL("/dashboard", request.url))
      : NextResponse.next();
  }

  if (!hasCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
