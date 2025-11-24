// ADMIN EDIT PANEL

"use client";
import AdminMenuTable from "@/components/AdminMenuTable";
import Notifications from "@/components/Notifications";
import { useNotification } from "@/lib/store/useNotification";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import items from "@/lib/services/items";
import AdminFormEdit from "@/components/AdminFormEdit";

interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  visibility: string;
}

export default () => {
  const [data, setData] = useState<Item[]>([]);
  const addNotification = useNotification((state) => state.addNotification);

  const { id } = useParams();

  const handleRead = async () => {
    try {
      const res = await items.getAll();
      setData(res);
    } catch {
      addNotification("Error al leer todos los items", true);
    }
  };

  useEffect(() => {
    if (id) {
      handleRead();
    }
  }, [id]);

  const updateItem = (res: any) => {
    setData(data.map((item: Item) => (item.id === res[0].id ? res[0] : item)));
  };

  const handleDeleteItem = (id: number) => {
    setData(data.filter((item) => item.id !== id));
  };

  return (
    <div>
      <AdminFormEdit id={id} onEdit={updateItem} />
      <br />
      <AdminMenuTable data={data} onDelete={handleDeleteItem} />
      <Notifications />
      <br />
    </div>
  );
};
