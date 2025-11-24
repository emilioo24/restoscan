"use client";
import Link from "next/link";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import items from "@/lib/services/items";
import { useNotification } from "@/lib/store/useNotification";
import InputField from "./InputField";

interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  visibility: string;
}

interface Props {
  id: any;
  onEdit: (item: Item) => void;
}

export default ({ id, onEdit }: Props) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("");
  const [visibility, setVisibility] = useState("available");
  const addNotification = useNotification((state) => state.addNotification);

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
      handleReadItem();
    }
  }, []);

  const handleEditItem = async (e: React.FormEvent) => {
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
      onEdit(res);
      addNotification("Item editado con éxito", false);
    } catch {
      addNotification("Error al editar el item", true);
    }

    setName("");
    setDescription("");
    setPrice(0);
    setCategory("");
    setVisibility("available");
  };

  return (
    <form onSubmit={handleEditItem} className="pt-10 mx-[40%]">
      <h1>Edita items de tu Menú</h1>
      <br />

      <InputField
        title={"Nombre"}
        value={name}
        htmlFor={"name"}
        type={"text"}
        onChange={setName}
      />

      <label htmlFor="description">Descripción</label>
      <br />
      <textarea
        className="w-full p-2 rounded-xl resize-none"
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      ></textarea>
      <br />

      <InputField
        title={"Precio"}
        value={price}
        htmlFor={"price"}
        type={"number"}
        onChange={setPrice}
      />

      <InputField
        title={"Categoría"}
        value={category}
        htmlFor={"category"}
        type={"text"}
        onChange={setCategory}
      />

      <label htmlFor="visibility">Visibilidad</label>
      <select
        className="w-full p-2 rounded-xl"
        id="visibility"
        onChange={(e) => setVisibility(e.target.value)}
        value={visibility}
      >
        <option value="available">Disponible</option>
        <option value="not available">No disponible</option>
      </select>
      <br />
      <br />
      <div className="text-center">
        <Button className="bg-gray-600 rounded" type="submit">
          Editar item
        </Button>
        <br />
        <br />
        <Link href={"/admin/crud"}>
          <Button className="bg-gray-600 rounded">Agrega items →</Button>
        </Link>
      </div>
    </form>
  );
};
