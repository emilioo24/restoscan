import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const PUT = async (req: Request) => {
  const supabase = await createClient();

  const body = await req.json();
  const { id, status, status_pay } = body;

  if (!status_pay) {
    const currentDay = new Date();
    const completed_at = `${currentDay.getHours()}:${currentDay.getMinutes()}`;

    const { data, error } = await supabase
      .from("Orders")
      .update({ status, completed_at })
      .eq("id", id)
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 200 });
  } else {
    const { data, error } = await supabase
      .from("Orders")
      .update({ status_pay })
      .eq("id", id)
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 200 });
  }
};
