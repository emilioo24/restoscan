import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const GET = async (req: Request, context: { params: Promise<{ id: number }> }) => {
    const supabase = await createClient()

    const { id } = await context.params

    const { data, error } = await supabase
    .from('Menu')
    .select("*")
    .eq("id", id)
    .single()

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data }, { status: 200 })
}