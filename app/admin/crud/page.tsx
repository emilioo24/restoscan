// ADMIN CRUD PANEL

"use client";
import AdminMenuTable from "@/components/AdminMenuTable";
import Notifications from "@/components/Notifications";
import { useNotification } from "@/lib/store/useNotification";
import { useState, useEffect } from "react";
import items from "@/lib/services/items";
import AdminForm from "@/components/AdminForm";
import AdminLeftHeader from "@/components/AdminLeftHeader";
import AdminTopHeader from "@/components/AdminTopHeader";

interface Item {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  visibility: string;
}

export default () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("");
  const [visibility, setVisibility] = useState("");
  const [data, setData] = useState<Item[]>([]);
  const addNotification = useNotification((state) => state.addNotification);

  useEffect(() => {
    handleRead();
  }, []);

  const handleRead = async () => {
    try {
      const res = await items.getAll();
      setData(res);
    } catch {
      addNotification("Error al leer todos los items", true);
    }
  };

  const addItem = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const body = {
        name,
        description,
        price,
        category,
        visibility,
      };
      const res = await items.insert(body);

      if (res) {
        setData((prevData) => [...prevData, res[0]]);
        setName("");
        setDescription("");
        setPrice(0);
        setCategory("");
        setVisibility("");
        addNotification("Item añadido con éxito", false);
      }
    } catch {
      addNotification("Error al guardar producto", true);
    }
  };

  const handleDeleteItem = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este item?")) return;

    try {
      const res = await items.deleteItem(id);
      if (!res) throw new Error("Error al eliminar");
      addNotification("Item eliminado exitosamente", false);
      setData(data.filter((item) => item.id !== id));
    } catch (error) {
      addNotification("Error al eliminar el producto", true);
    }
  };

  return (
    <>
      <AdminTopHeader />
      <div className="flex justify-between">
        <div>
          <AdminLeftHeader />
        </div>
        <div className="w-[90%] m-2">
          <AdminForm
            onSubmit={addItem}
            name={name}
            description={description}
            price={price}
            category={category}
            visibility={visibility}
            onNameChange={setName}
            onDescriptionChange={setDescription}
            onPriceChange={setPrice}
            onCategoryChange={setCategory}
            onVisibilityChange={setVisibility}
            title="Agrega items a tu Menú"
            button="Añadir item"
          />
          <AdminMenuTable data={data} onDelete={handleDeleteItem} />
          <br />
          <Notifications />
        </div>
      </div>
    </>
  );
};
