import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The login page, and the login/logout API routes themselves, must
  // stay reachable, or nobody could ever log in or out.
  if (
    pathname === "/admin/login" ||
    pathname === "/api/admin/login" ||
    pathname === "/api/admin/logout"
  ) {
    return NextResponse.next();
  }

  const isProtected =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api/admin") ||
    pathname === "/blog/new";

  if (isProtected) {
    const cookie = request.cookies.get("eco_admin_pw")?.value;
    const expected = process.env.ADMIN_PASSWORD;

    if (!expected || cookie !== expected) {
      if (pathname.startsWith("/api/admin")) {
        return NextResponse.json({ error: "Not authorised." }, { status: 401 });
      }
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/blog/new"],
};