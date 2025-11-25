"use client"
import items from "@/lib/services/items";
import { useEffect, useState } from "react";

interface Item {
  name: string
  quantity: number
}

interface Data {
  id: number
  table: number
  items: Item[]
  note: string
  created_at: string
  status: string
}

export default () => {
  const [ data, setData ] = useState<Data[]>([])

  useEffect(() => {
    readOrders()
  }, [])

  const readOrders = async () => {
    const orders = await items.getOrders()
    setData(orders)
  }

  const handleComplete = () => {
    
  }

  return (
    <div>
      <h1 className="p-2 text-xl">Pedidos</h1>
      <table className="w-full border-collapse border border-white">
        <tbody>
          <tr className="bg-gray-800">
            <td className="border border-white p-2 text-center">N°</td>
            <td className="border border-white p-2 text-center">Mesa</td>
            <td className="border border-white p-2 text-center">Pedido</td>
            <td className="border border-white p-2 text-center">
              Notas adicionales
            </td>
            <td className="border border-white p-2 text-center">Hora</td>
            <td className="border border-white p-2 text-center">Estado</td>
            <td className="border border-white p-2 text-center"></td>
          </tr>

          {data.map((item) => (
            <tr key={item.id}>
              <td className="border border-white p-2 text-center">{item.id}</td>
              <td className="border border-white p-2 text-center">
                {item.table}
              </td>
              <td className="border border-white p-2 text-center">
                {item.items.map((i: any) => (
                  <span key={i.id}>
                    <span>
                      - {i.name} x{i.quantity}
                    </span>
                    <br />
                  </span>
                ))}
              </td>
              <td className="border border-white p-2 text-center">
                {item.note}
              </td>
              <td className="border border-white p-2 text-center">
                {item.created_at}
              </td>
              <td className="border border-white p-2 text-center">
                {item.status === "in process" ? "En proceso" : "Listo"}
              </td>
              <td className="border border-white p-2 text-center">
                {item.status === "in process" ? (
                  <span onClick={() => handleComplete} className="bg-blue-800 p-1 rounded cursor-pointer">
                    Completar
                  </span>
                ) : (
                  ""
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
