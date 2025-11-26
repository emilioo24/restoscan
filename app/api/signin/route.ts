import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  const body = await req.json();
  console.log(body)

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({
    email: body.email,
    password: body.password,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ data }, { status: 200 });
};
