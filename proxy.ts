import { JwtPayload } from "jsonwebtoken";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { jwtUtils } from "./utils/jwt";

const AUTH_ROUTES = ["/login", "/register"];

const PUBLIC_ROUTES = ["/", "/news"];

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const accessToken =
    request.cookies.get("accessToken")?.value;

  const decodedAccessToken = accessToken
    ? jwtUtils.verifyToken(
        accessToken,
        process.env.JWT_ACCESS_SECRET as string,
      )
    : null;

  let userRole = null;

  if (
    decodedAccessToken?.success &&
    decodedAccessToken.data
  ) {
    userRole = (
      decodedAccessToken.data as JwtPayload
    ).role;
  }

  if (
    accessToken &&
    AUTH_ROUTES.includes(pathname)
  ) {
    if (userRole === "USER") {
      return NextResponse.redirect(
        new URL("/dashboard", request.url),
      );
    } else if (userRole === "ADMIN") {
      return NextResponse.redirect(
        new URL("/admin-dashboard", request.url),
      );
    } else if (userRole === "AUTHOR") {
      return NextResponse.redirect(
        new URL("/author-dashboard", request.url),
      );
    } else {
      return NextResponse.redirect(
        new URL("/", request.url),
      );
    }
  }

  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(route + "/"),
  );

  const isAuthRoute = AUTH_ROUTES.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(route + "/"),
  );

  if (
    !accessToken &&
    !isPublicRoute &&
    !isAuthRoute
  ) {
    return NextResponse.redirect(
      new URL("/login", request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|favicon.ico|_next/image|.*\\.png$).*)",
  ],
};