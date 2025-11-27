import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  const supabase = await createClient();
  const { db, ...body } = await req.json();

  const { data, error } = await supabase
    .from(db)
    .upsert(body, { onConflict: body.id ? "id" : "number" })
    .select();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 200 });
};
