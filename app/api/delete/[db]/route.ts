import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const DELETE = async (
  req: Request,
  context: { params: Promise<{ db: string }> }
) => {
  const supabase = await createClient();
  const { db } = await context.params;
  const { searchParams } = new URL(req.url)
  const id = searchParams.get("id")

  const { data, error } = await supabase
    .from(db)
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    {
      message: "Item eliminado exitosamente",
      data,
    },
    { status: 200 }
  );
};
