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
}

export default ({ data }: Props) => {
    return (
        <div>
            <h1 className="p-2 text-xl">Items del restaurante</h1>
            {
                data.length > 0 ? (
                    <table className="w-full border-collapse border boder-white">
                        <tbody>
                            <tr className="bg-gray-800">
                                <td className="border boder-white p-2">Nombre</td>
                                <td className="border boder-white p-2">Descripción</td>
                                <td className="border boder-white p-2">Categoría</td>
                                <td className="border boder-white p-2">Precio</td>
                                <td className="border boder-white p-2"></td>
                                <td className="border boder-white p-2"></td>
                            </tr>
                            {
                                data.map((item: Item) => (
                                    <tr key={item.id}>
                                        <td className="border boder-white p-2">{item.name}</td>
                                        <td className="border boder-white p-2">{item.description}</td>
                                        <td className="border boder-white p-2 text-center">{item.category}</td>
                                        <td className="border boder-white p-2 text-center">${item.price.toLocaleString("es-AR")}</td>
                                        <td className="border boder-white p-2 text-center">
                                            <Link href={"/admin/crud/edit"} className="bg-yellow-800 p-1 rounded">Editar</Link>
                                        </td>
                                        <td className="border boder-white p-2 text-center">
                                            <button className="bg-red-800 p-1 rounded">Borrar</button>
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