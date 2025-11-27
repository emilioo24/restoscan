import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const GET = async (
  req: Request,
  context: { params: Promise<{ db: string }> }
) => {
  const supabase = await createClient();
  const { searchParams } = new URL(req.url)
  const id = searchParams.get("id")

  const { db } = await context.params;
  console.log(id)

  const { data, error } = await supabase
    .from(db)
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 200 });
};
