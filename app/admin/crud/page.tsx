"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"

export default () => {

    const [ name, setName ] = useState("")
    const [ description, setDescription ] = useState("")
    const [ price, setPrice ] = useState(0)
    const [ category, setCategory ] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const data = {
            name,
            description,
            price,
            category
        }
        
        setName("")
        setDescription("")
        setPrice(0)
        setCategory("")
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Nombre</label>
                <input 
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <br />
                <label htmlFor="description">Descripción</label>
                <textarea 
                    id="description" 
                    className="resize-none"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                ></textarea>
                <br />
                <label htmlFor="price">Precio</label>
                <input 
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
                <input 
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                 />
                <br />
                <Button className="bg-gray-600" type="submit">Añadir plato</Button>
            </form>
        </div>
    )
}