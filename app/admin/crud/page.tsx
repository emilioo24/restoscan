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
  const [id, setId] = useState(null);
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
      const res = await items.getAll("Menu");
      setData(res);
    } catch {
      addNotification("Error al leer todos los items", true);
    }
  };

  const addItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const body = {
        id: id ? id : data.length + 1 ,
        name,
        description,
        price,
        category,
        visibility,
        db: "Menu"
      };
      const res = await items.upsert(body);
      if (res) {
        setName("");
        setDescription("");
        setPrice(0);
        setCategory("");
        setVisibility("");
        addNotification("Item guardado con éxito", false);
      }
      setData((prevData) => {
        const updated = res[0];
        const exists = prevData.some((i) => i.id === updated.id);
        if (exists) {
          return prevData.map((i) => (i.id === updated.id ? updated : i));
        }
        return [...prevData, updated];
      });
    } catch {
      addNotification("Error al guardar el item", true);
    }
  };

  const handleDeleteItem = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este item?")) return;

    try {
      const res = await items.deleteOne(id, "Menu");
      if (!res) throw new Error("Error al eliminar");
      addNotification("Item eliminado exitosamente", false);
      setData(data.filter((item) => item.id !== id));
    } catch (error) {
      addNotification("Error al eliminar el producto", true);
    }
  };

  const handleEditItem = async (id: number) => {
    try {
      const res = await items.getOne(id, "Menu");
      if (res) {
        setId(res.id);
        setName(res.name);
        setDescription(res.description);
        setPrice(res.price);
        setCategory(res.category);
        setVisibility(res.visibility);
      }
    } catch {
      addNotification("Error con el servidor", true);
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
            title="Agrega o edita items de tu Menú"
            button="Guardar"
          />
          <AdminMenuTable
            data={data}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
          />
          <br />
          <Notifications />
        </div>
      </div>
    </>
  );
};
