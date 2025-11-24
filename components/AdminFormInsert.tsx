import { useState } from "react";
import { Button } from "./ui/button";
import { useNotification } from "@/lib/store/useNotification";
import items from "@/lib/services/items";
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
  onItemAdded: (item: Item) => void;
}

export default ({ onItemAdded }: Props) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("");
  const [visibility, setVisibility] = useState("available");
  const addNotification = useNotification((state) => state.addNotification);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const body = {
        name,
        description,
        price,
        category,
      };
      const res = await items.insert(body);

      if (res) {
        onItemAdded(res[0]);
        setName("");
        setDescription("");
        setPrice(0);
        setCategory("");
        addNotification("Item añadido con éxito", false);
      }
    } catch {
      addNotification("Error al guardar producto", true);
    }
  };

  return (
    <form className="pt-10 mx-[40%]" onSubmit={handleSubmit}>
      <h1>Agrega items a tu Menú</h1>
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
      <br />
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
          Añadir item
        </Button>
      </div>
    </form>
  );
};
