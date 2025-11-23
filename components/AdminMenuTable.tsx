"use client"
import { useNotification } from "@/store/useNotification"
import Link from "next/link"

interface Item {
    id: number
    name: string
    description: string
    price: number
    category: string
}

interface Props {
    data: Item[]
    onDelete: (id: number) => void
}

export default ({ data, onDelete }: Props) => {
    const addNotification = useNotification((state) => state.addNotification)

    const handleDelete = async (id: number) => {
        if (!confirm("¿Estás seguro de eliminar este item?")) return

        try {
            const res = await fetch(`http://localhost:3000/api/delete/${id}`, {
                method: "DELETE"
            })

            if (!res.ok) throw new Error('Error al eliminar')

            addNotification("Item eliminado exitosamente", false)

            onDelete(id)
        } catch (error) {
            addNotification("Error al eliminar el producto", true)
        }
    }

    

    return (
        <div>
            <h1 className="p-2 text-xl">Items del restaurante</h1>
            {
                data.length > 0 ? (
                    <table className="w-full border-collapse border border-white">
                        <tbody>
                            <tr className="bg-gray-800">
                                <td className="border border-white p-2">Nombre</td>
                                <td className="border border-white p-2">Descripción</td>
                                <td className="border border-white p-2">Categoría</td>
                                <td className="border border-white p-2">Precio</td>
                                <td className="border border-white p-2"></td>
                                <td className="border border-white p-2"></td>
                            </tr>
                            {
                                data.map((item: Item) => (
                                    <tr key={item.id}>
                                        <td className="border border-white p-2">{item.name}</td>
                                        <td className="border border-white p-2">{item.description}</td>
                                        <td className="border border-white p-2 text-center">{item.category}</td>
                                        <td className="border border-white p-2 text-center">${item.price.toLocaleString("es-AR")}</td>
                                        <td className="border border-white p-2 text-center">
                                            <Link href={`/admin/crud/edit/${item.id}`} className="bg-yellow-800 p-1 rounded">Editar</Link>
                                        </td>
                                        <td className="border border-white p-2 text-center">
                                            <span onClick={() => handleDelete(item.id)} className="bg-red-800 p-1 rounded cursor-pointer">Borrar</span>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                ) : (
                    <div>
                        No hay items cargados
                    </div>
                )
            }
        </div>
    )
}