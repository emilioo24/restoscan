import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const DELETE = async (
  req: Request,
  context: { params: Promise<{ id: number }> }
) => {
  const supabase = await createClient();

  const { id } = await context.params;

  const { data, error } = await supabase
    .from("Menu")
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
