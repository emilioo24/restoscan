import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const GET = async (req: Request) => {
    const supabase = await createClient()

    const { data, error } = await supabase
    .from('Menu')
    .select()
    .order("id", { ascending: true })

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data }, { status: 200 })
}