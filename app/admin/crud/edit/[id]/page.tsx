"use client"
import AdminMenuTable from "@/components/AdminMenuTable"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

interface Item {
    id: number
    name: string
    description: string
    price: number
    category: string
}

export default () => {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState(0)
    const [category, setCategory] = useState("")
    const [data, setData] = useState<Item[]>([])

    const { id } = useParams()
    
    const handleReadItem = async () => {
        try {
            const res = await fetch(`http://localhost:3000/api/get/${id}`, {
                method: "GET",
            })
            const result = await res.json()
            setName(result.data.name)
            setDescription(result.data.description)
            setPrice(result.data.price)
            setCategory(result.data.category)
        } catch {
            alert("Error al leer un item")
        }
    }

    const handleRead = async () => {
        try {
            const res = await fetch("http://localhost:3000/api/read", {
                method: "GET",
            })
            const result = await res.json()
            setData(result.data)
        } catch {
            alert("Error al leer todos los items")
        }
    }

    useEffect(() => {
        if (id) {
            handleReadItem()
            handleRead()
        }
    }, [id])

    const handleEditItem = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            const res = await fetch("http://localhost:3000/api/update", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id,
                    name,
                    description,
                    price,
                    category
                })
            })

            if (!res.ok) throw new Error("Error al actualizarse")

            const result = await res.json()
            const updatedItems = data.map((item: Item) => 
                item.id === result.data[0].id ? result.data[0] : item
            )
            setData(updatedItems)
            alert("Item actualizado exitosamente")
        } catch {
            alert("Error al editar el item")
        }

        setName("")
        setDescription("")
        setPrice(0)
        setCategory("")
    }

    return (
        <div>
            <form onSubmit={handleEditItem} className="pt-10 mx-[40%]">
                <h1>Edita items de tu Menú</h1>
                <br />

                <label htmlFor="name">Nombre</label>
                <br />
                <input
                    className="w-full p-2 rounded-xl" 
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <br />
                
                <label htmlFor="description">Descripción</label>
                <br />
                <textarea 
                    className="w-full p-2 rounded-xl resize-none"
                    id="description" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                ></textarea>
                <br />
                
                <label htmlFor="price">Precio</label>
                <br />
                <input 
                    className="w-full p-2 rounded-xl"
                    id="price"
                    value={price}
                    type="number"
                    step={0.01}
                    min={0}
                    onChange={(e) => setPrice(parseFloat(e.target.value))}
                    required
                />
                <br />
                
                <label htmlFor="category">Categoría</label>
                <br />
                <input 
                    className="w-full p-2 rounded-xl"
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                    />
                <br />
                <br />
                <div className="text-center">
                    <Button className="bg-gray-600" type="submit">Editar item</Button>
                    <br />
                    <br />
                    <Link href={"/admin/crud"}>
                        <Button className="bg-gray-600">
                            Agrega items →
                        </Button>
                    </Link>
                </div>
            </form>
            
            <br />

            <AdminMenuTable data={data} />
            <br />
        </div>
    )
}