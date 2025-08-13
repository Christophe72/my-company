import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const userId = request.cookies.get("userId");
  const { pathname } = request.nextUrl;

  // Routes protégées
  const protectedRoutes = ["/dashboard", "/clients"];

  // Routes d'authentification
  const authRoutes = ["/signin", "/signup"];

  // Si l'utilisateur est connecté et tente d'accéder aux pages d'auth, le rediriger
  if (userId && authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Si l'utilisateur n'est pas connecté et tente d'accéder aux pages protégées
  if (!userId && protectedRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/clients/:path*", "/signin", "/signup"],
};
