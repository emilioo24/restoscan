import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const PUT = async (req: Request) => {
  const supabase = await createClient();
  const { db, id, ...body } = await req.json();

  const { data, error } = await supabase
    .from(db)
    .update(body)
    .eq("id", id)
    .select();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 200 });
};
