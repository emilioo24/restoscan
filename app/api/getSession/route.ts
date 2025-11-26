import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const GET = async () => {
  const supabase = await createClient();

  const res = await supabase.auth.getSession();
  
  if (!res) {
    return NextResponse.json(
      { error: "Error al cargar datos" },
      { status: 500 }
    );
  }
  return NextResponse.json({ res }, { status: 200 });
};
