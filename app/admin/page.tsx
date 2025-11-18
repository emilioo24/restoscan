import { createClient } from "@/lib/supabase/server"

export default async () => {
    const supabase = await createClient()

    const { data: Menu } = await supabase
    .from("Menu")
    .select()
    
    return (
        <div>
            {JSON.stringify(Menu, null, 2)}
        </div>
    )
}