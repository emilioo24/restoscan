"use client"

import AdminFormInsert from "@/components/AdminFormInsert"
import AdminMenuTable from "@/components/AdminMenuTable"
import { useState, useEffect } from "react"

interface Item {
    id: number
    name: string
    description: string
    category: string
    price: number
}


export default () => {
    const [ data, setData ] = useState<Item[]>([])
    
    useEffect(() => {
        handleRead()
    }, [])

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

    const addData = (newData: Item) => {
        setData(prevData => [...prevData, newData])
    }

    return (
        <div>
            <AdminFormInsert onItemAdded={addData} />
            <AdminMenuTable data={data} />
            <br />
        </div>
    )
}