// ADMIN EDIT PANEL

"use client";
import AdminMenuTable from "@/components/AdminMenuTable";
import Notifications from "@/components/Notifications";
import { useNotification } from "@/lib/store/useNotification";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import items from "@/lib/services/items";
import AdminForm from "@/components/AdminForm";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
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

  const { id } = useParams();

  const handleRead = async () => {
    try {
      const res = await items.getAll();
      setData(res);
    } catch {
      addNotification("Error al leer todos los items", true);
    }
  };

  const handleReadItem = async () => {
    try {
      const res = await items.getOne(id);
      setName(res.name);
      setDescription(res.description);
      setPrice(res.price);
      setCategory(res.category);
      setVisibility(res.visibility);
    } catch {
      addNotification("Error al leer un item", true);
    }
  };

  useEffect(() => {
    if (id) {
      handleRead();
      handleReadItem();
    }
  }, [id]);

  const updateItem = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const body = {
        id,
        name,
        description,
        price,
        category,
        visibility,
      };
      const res = await items.update(body);
      if (!res) throw new Error("Error al actualizarse");
      setData(
        data.map((item: Item) => (item.id === res[0].id ? res[0] : item))
      );
      addNotification("Item editado con éxito", false);
    } catch {
      addNotification("Error al editar el item", true);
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
    <div>
      <AdminForm
        onSubmit={updateItem}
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
        title="Edita los items de tu Menú"
        button="Editar item"
      />
      <br />
      <div className="text-center">
        <Link href={"/admin/crud"}>
          <Button className="bg-gray-600 rounded">Agrega items →</Button>
        </Link>
      </div>
      <AdminMenuTable data={data} onDelete={handleDeleteItem} />
      <Notifications />
      <br />
    </div>
  );
};
