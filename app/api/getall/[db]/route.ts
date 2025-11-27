import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const GET = async (
  req: Request,
  context: { params: Promise<{ db: string }> }
) => {
  const supabase = await createClient();
  const { db } = await context.params

  let asc = true
  if (db === "Orders") {
    asc = false
  }

  const { data, error } = await supabase
    .from(db)
    .select()
    .order("id", { ascending: asc });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 200 });
};
