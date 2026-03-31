"use client";
import AdminKitchenTable from "@/components/AdminKitchenTable";
import Notifications from "@/components/Notifications";
import items from "@/lib/services/items";
import { useNotification } from "@/lib/store/useNotification";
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
  status_pay: string;
}

export default () => {
  const [data, setData] = useState<Data[]>([]);
  const addNotification = useNotification((state) => state.addNotification);

  useEffect(() => {
    readOrders();
    const interval = setInterval(readOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  const readOrders = async () => {
    const orders = await items.getAll("Orders");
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
      addNotification("Pedido completado con éxito", false);
    }
  };

  const handlePay = async (orderId: number) => {
    const body = {
      id: orderId,
      status_pay: "paid",
    };
    const res = await items.updateOrder(body);
    if (res) {
      setData(data.map((item: any) => (item.id === res[0].id ? res[0] : item)));
      addNotification("Pedido pagado con éxito", false);
    }
  };

  return (
    <div>
      <h1 className="p-2 text-xl">Pedidos</h1>
      <Notifications />
      <AdminKitchenTable
        orderData={data}
        onComplete={handleComplete}
        onPay={handlePay}
      />
    </div>
  );
};
