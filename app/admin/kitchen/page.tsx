"use client";
import items from "@/lib/services/items";
import { useEffect, useState } from "react";

interface Item {
  name: string;
  quantity: number;
}

interface Data {
  id: number;
  table: number;
  items: Item[];
  note: string;
  created_at: string;
  completed_at: string;
  status: string;
}

export default () => {
  const [data, setData] = useState<Data[]>([]);

  useEffect(() => {
    readOrders();
  }, []);

  const readOrders = async () => {
    const orders = await items.getOrders();
    setData(orders);
  };

  const handleComplete = async (orderId: number) => {
    const body = {
      id: orderId,
      status: "completed",
    };
    const res = await items.updateOrder(body);
    if (res) {
      setData(data.map((item: any) => (item.id === res[0].id ? res[0] : item)));
    }
  };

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
            <td className="border border-white p-2 text-center">Hora creado</td>
            <td className="border border-white p-2 text-center">
              Hora completado
            </td>
            <td className="border border-white p-2 text-center">Estado</td>
            <td className="border border-white p-2 text-center"></td>
          </tr>

          {data.map((order) => (
            <tr key={order.id}>
              <td className="border border-white p-2 text-center">
                {order.id}
              </td>
              <td className="border border-white p-2 text-center">
                {order.table}
              </td>
              <td className="border border-white p-2 text-center">
                {order.items.map((i: any) => (
                  <span key={i.id}>
                    <span>
                      - {i.name} x{i.quantity}
                    </span>
                    <br />
                  </span>
                ))}
              </td>
              <td className="border border-white p-2 text-center">
                {order.note}
              </td>
              <td className="border border-white p-2 text-center">
                {order.created_at}
              </td>
              <td className="border border-white p-2 text-center">
                {order.completed_at}
              </td>
              <td className="border border-white p-2 text-center">
                {order.status === "in process" ? (
                  <span className="text-yellow-500">En proceso</span>
                ) : (
                  <span className="text-green-500">Completado</span>
                )}
              </td>
              <td className="border border-white p-2 text-center">
                {order.status === "in process" ? (
                  <span
                    onClick={() => handleComplete(order.id)}
                    className="bg-blue-800 p-1 rounded cursor-pointer"
                  >
                    Completar
                  </span>
                ) : (
                  "-"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
