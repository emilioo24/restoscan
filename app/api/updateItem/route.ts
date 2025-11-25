import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const PUT = async (req: Request) => {
  const supabase = await createClient();

  const body = await req.json();
  const { id, name, description, price, category, visibility } = body;

  const { data, error } = await supabase
    .from("Menu")
    .update({ name, description, price, category, visibility })
    .eq("id", id)
    .select();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 200 });
};
