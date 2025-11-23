"use client"

import AdminFormInsert from "@/components/AdminFormInsert"
import AdminMenuTable from "@/components/AdminMenuTable"
import Notifications from "@/components/Notifications"
import { useNotification } from "@/store/useNotification"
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
    const addNotification = useNotification((state) => state.addNotification)
    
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
            addNotification("Error al leer todos los items", true)
        }
    }

    const addData = (newData: Item) => {
        setData(prevData => [...prevData, newData])
    }

    const handleDeleteItem = (id: number) => {
        setData(data.filter((item) => item.id !== id))
    }

    return (
        <div>
            <AdminFormInsert onItemAdded={addData} />
            <AdminMenuTable data={data} onDelete={handleDeleteItem} />
            <br />
            <Notifications />
        </div>
    )
}