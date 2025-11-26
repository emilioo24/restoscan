import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export const POST = async () => {
    const supabase = await createClient()
    
    const res = await supabase.auth.signOut()

    if (!res) {
        return NextResponse.json({ error: "Error al cerrar sesión" }, { status: 500 })
    }
    return NextResponse.json({ res })
}