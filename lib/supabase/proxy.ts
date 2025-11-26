import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { hasEnvVars } from "../utils";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  if (!hasEnvVars) return supabaseResponse;

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // 🔐 Obtener usuario autenticado
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  const { pathname } = request.nextUrl;

  // 🔓 RUTAS PÚBLICAS
  const publicPaths = ["/", "/login", "/api/signin"];
  const isPublic = publicPaths.includes(pathname);

  // /menu/[número]
  const isMenuRoute = /^\/menu\/\d+$/.test(pathname);

  // 🔥 EL USUARIO NO ESTÁ LOGUEADO
  if (!user) {
    // permitir acceso a rutas públicas o menú
    if (isPublic || isMenuRoute) {
      return supabaseResponse;
    }

    // bloquear cualquier ruta privada
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // 🔥 EL USUARIO ESTÁ LOGUEADO
  // impedir que acceda a /login
  if (user && pathname === "/login") {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  // permitir el acceso a cualquier otra ruta privada
  return supabaseResponse;
}
