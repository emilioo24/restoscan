import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const GET = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;

  if (!token) {
    return NextResponse.json({ data: null }, { status: 200 });
  }

  const payload = await verifyToken(token);
  return NextResponse.json({ data: payload }, { status: 200 });
};
