import { useState } from "react"
import { Button } from "./ui/button"
import { useNotification } from "@/store/useNotification"

interface Item {
    id: number
    name: string
    description: string
    price: number
    category: string
}

interface Props {
    onItemAdded: (item: Item) => void
}

export default ({ onItemAdded }: Props) => {
    const [ name, setName ] = useState("")
    const [ description, setDescription ] = useState("")
    const [ price, setPrice ] = useState(0)
    const [ category, setCategory ] = useState("")
    const addNotification = useNotification((state) => state.addNotification)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            const res = await fetch("http://localhost:3000/api/insert", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, description, price, category })
            })

            const result = await res.json()

            if (res.ok) {
                onItemAdded(result.data[0])
                setName("")
                setDescription("")
                setPrice(0)
                setCategory("")
                addNotification("Item añadido con éxito", false)
            }
        } catch {
            addNotification("Error al guardar producto", true)
        }
        
    }

    return (
        <form className="pt-10 mx-[40%]" onSubmit={handleSubmit}>
            <h1>Agrega items a tu Menú</h1>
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
                <Button className="bg-gray-600" type="submit">Añadir item</Button>
            </div>
        </form>
    )
}