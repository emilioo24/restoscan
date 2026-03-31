import { NextResponse } from "next/server";

export const POST = async () => {
  const response = NextResponse.json({ data: true }, { status: 200 });
  response.cookies.set("admin_session", "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
};
