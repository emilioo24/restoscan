import { createToken } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  const { user, password } = await req.json();

  if (!user || !password) {
    return NextResponse.json({ error: "Faltan credenciales" }, { status: 400 });
  }

  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("Admin")
    .select()
    .eq("username", user)
    .eq("password", password)
    .single();

  if (error || !data) {
    console.error("[signin] Supabase error:", error?.message, error?.code);
    return NextResponse.json({ error: "Usuario o contraseña incorrectos" }, { status: 401 });
  }

  const token = await createToken({ id: data.id, user: data.username });

  const response = NextResponse.json({ data: { id: data.id, user: data.username } }, { status: 200 });
  response.cookies.set("admin_session", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 86400,
  });

  return response;
};
