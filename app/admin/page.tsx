"use client";
import AdminLeftHeader from "@/components/AdminLeftHeader";
import AdminTopHeader from "@/components/AdminTopHeader";
import Notifications from "@/components/Notifications";
import items from "@/lib/services/items";
import { useEffect, useState } from "react";

interface StatCard {
  label: string;
  value: string | number;
  color: string;
}

export default () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [tables, setTables] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [o, t] = await Promise.all([
          items.getAll("Orders"),
          items.getAll("Tables"),
        ]);
        setOrders(o || []);
        setTables(t || []);
      } catch {
        // silently fail on dashboard
      }
    };
    load();
  }, []);

  const activeOrders = orders.filter((o) => o.status === "in process").length;
  const pendingPayment = orders.filter((o) => o.status_pay === "pending").length;
  const availableTables = tables.filter((t) => t.status === "available").length;

  const stats: StatCard[] = [
    { label: "Pedidos activos", value: activeOrders, color: "bg-blue-800" },
    { label: "Pagos pendientes", value: pendingPayment, color: "bg-yellow-800" },
    { label: "Mesas disponibles", value: `${availableTables} / ${tables.length}`, color: "bg-green-800" },
    { label: "Total de pedidos", value: orders.length, color: "bg-gray-700" },
  ];

  return (
    <>
      <Notifications />
      <AdminTopHeader />
      <div className="flex justify-between">
        <div>
          <AdminLeftHeader />
        </div>
        <div className="m-4 w-full">
          <h1 className="text-xl mb-6">Panel de administración</h1>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((s) => (
              <div key={s.label} className={`${s.color} rounded-lg p-4 text-center`}>
                <div className="text-3xl font-bold">{s.value}</div>
                <div className="text-sm text-gray-300 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Active orders preview */}
          {activeOrders > 0 && (
            <div>
              <h2 className="text-lg mb-3">Pedidos en proceso</h2>
              <table className="w-full border-collapse border border-gray-700">
                <tbody>
                  <tr className="bg-gray-800">
                    <td className="border border-gray-700 p-2 text-center">N°</td>
                    <td className="border border-gray-700 p-2 text-center">Mesa</td>
                    <td className="border border-gray-700 p-2 text-center">Items</td>
                    <td className="border border-gray-700 p-2 text-center">Hora</td>
                    <td className="border border-gray-700 p-2 text-center">Pago</td>
                  </tr>
                  {orders
                    .filter((o) => o.status === "in process")
                    .map((o) => (
                      <tr key={o.id}>
                        <td className="border border-gray-700 p-2 text-center">{o.id}</td>
                        <td className="border border-gray-700 p-2 text-center">{o.table}</td>
                        <td className="border border-gray-700 p-2 text-center">
                          {o.items.map((i: any) => `${i.name} x${i.quantity}`).join(", ")}
                        </td>
                        <td className="border border-gray-700 p-2 text-center">{o.created_at}</td>
                        <td className="border border-gray-700 p-2 text-center">
                          {o.status_pay === "pending" ? (
                            <span className="text-yellow-500">Pendiente</span>
                          ) : (
                            <span className="text-green-500">Pagado</span>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
