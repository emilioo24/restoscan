import { verifyToken } from "@/lib/auth";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const publicPaths = ["/", "/login", "/reserve", "/api/signin", "/api/upsert"];
  const isPublic = publicPaths.includes(pathname);
  const isMenuRoute = /^\/menu\/\d+$/.test(pathname);

  const token = request.cookies.get("admin_session")?.value;
  const user = token ? await verifyToken(token) : null;

  if (!user) {
    if (isPublic || isMenuRoute) return NextResponse.next({ request });
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (pathname === "/login") {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return NextResponse.next({ request });
}
