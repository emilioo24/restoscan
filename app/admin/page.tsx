import { createClient } from "@/lib/supabase/server"

export default async () => {
    const supabase = await createClient()

    const { data: Menu } = await supabase
    .from("Menu")
    .select()
    
    return (
        <div>
            <h1 className="p-2 text-xl">Platos del restaurante</h1>
            {
                Menu !== null ? (
                    <table className="w-full border-collapse border boder-white">
                        <tbody>
                            <tr className="bg-gray-800">
                                <td className="border boder-white p-2">Nombre</td>
                                <td className="border boder-white p-2">Descripción</td>
                                <td className="border boder-white p-2">Categoría</td>
                                <td className="border boder-white p-2">Precio</td>
                            </tr>
                            {
                                Menu.map((food) => (
                                    <tr key={food.id}>
                                        <td className="border boder-white p-2">{food.name}</td>
                                        <td className="border boder-white p-2">{food.description}</td>
                                        <td className="border boder-white p-2">{food.category}</td>
                                        <td className="border boder-white p-2">{food.price}</td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                ) : (
                    <div>
                        No hay platos cargados
                    </div>
                )
            }
        </div>
    )
}