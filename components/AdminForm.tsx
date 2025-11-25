import { Button } from "./ui/button";
import InputField from "./InputField";

interface Props {
  name: string;
  description: string;
  price: number;
  category: string;
  visibility: string;
  onNameChange: (v: string) => void;
  onDescriptionChange: (v: string) => void;
  onPriceChange: (v: number) => void;
  onCategoryChange: (v: string) => void;
  onVisibilityChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  title: string;
  button: string;
}

export default ({
  onSubmit,
  name,
  description,
  price,
  category,
  visibility,
  onNameChange,
  onDescriptionChange,
  onPriceChange,
  onCategoryChange,
  onVisibilityChange,
  title,
  button,
}: Props) => {
  return (
    <form className="pt-10 mx-[40%]" onSubmit={onSubmit}>
      <h1>{title}</h1>
      <br />

      <InputField
        title={"Nombre"}
        value={name}
        htmlFor={"name"}
        type={"text"}
        onChange={onNameChange}
      />

      <label htmlFor="description">Descripción</label>
      <br />
      <textarea
        className="w-full p-2 rounded-xl resize-none"
        id="description"
        value={description}
        onChange={(e) => onDescriptionChange(e.target.value)}
        required
      ></textarea>
      <br />

      <InputField
        title={"Precio"}
        value={price}
        htmlFor={"price"}
        type={"number"}
        onChange={onPriceChange}
      />

      <InputField
        title={"Categoría"}
        value={category}
        htmlFor={"category"}
        type={"text"}
        onChange={onCategoryChange}
      />

      <label htmlFor="visibility">Visibilidad</label>
      <br />
      <select
        className="w-full p-2 rounded-xl"
        id="visibility"
        onChange={(e) => onVisibilityChange(e.target.value)}
        value={visibility}
      >
        <option value="">-</option>
        <option value="available">Disponible</option>
        <option value="not available">No disponible</option>
      </select>
      <br />
      <br />
      <div className="text-center">
        <Button className="bg-gray-600 rounded" type="submit">
          {button}
        </Button>
      </div>
    </form>
  );
};
