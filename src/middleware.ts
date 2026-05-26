import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    // Kalau belum login
    if (!token) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    // Kalau akses /user tapi bukan role user
    if (pathname.startsWith("/user") && token.role !== "user") {
      return NextResponse.redirect(new URL("/hrd/dashboard", req.url));
    }

    // Kalau akses /hrd tapi bukan role hrd
    if (pathname.startsWith("/hrd") && token.role !== "hrd") {
      return NextResponse.redirect(new URL("/user/dashboard", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/user/:path*", "/hrd/:path*"],
};