"use client";
import Link from "next/link";

interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  visibility: string;
}

interface Props {
  data: Item[];
  onEdit: (id: number) => void
  onDelete: (id: number) => void;
}

export default ({ data, onEdit, onDelete }: Props) => {
  return (
    <div>
      <h1 className="p-2 text-xl">Items del restaurante</h1>
      {data.length > 0 ? (
        <table className="w-full border-collapse border border-white">
          <tbody>
            <tr className="bg-gray-800">
              <td className="border border-white p-2">Nombre</td>
              <td className="border border-white p-2">Descripción</td>
              <td className="border border-white p-2">Categoría</td>
              <td className="border border-white p-2">Precio</td>
              <td className="border border-white p-2">Disponibilidad</td>
              <td className="border border-white p-2"></td>
              <td className="border border-white p-2"></td>
            </tr>
            {data.map((item: Item) => (
              <tr key={item.id}>
                <td className="border border-white p-2">{item.name}</td>
                <td className="border border-white p-2">{item.description}</td>
                <td className="border border-white p-2 text-center">
                  {item.category}
                </td>
                <td className="border border-white p-2 text-center">
                  ${item.price.toLocaleString("es-AR")}
                </td>
                <td className="border border-white p-2 text-center">
                  {item.visibility === "available" ? (
                    <span className="text-green-500">Disponible</span>
                  ) : (
                    <span className="text-red-500">No disponible</span>
                  )}
                </td>
                <td className="border border-white p-2 text-center">
                  <span
                    onClick={() => onEdit(item.id)}
                    className="bg-yellow-800 p-1 rounded cursor-pointer"
                  >
                    Editar
                  </span>
                </td>
                <td className="border border-white p-2 text-center">
                  <span
                    onClick={() => onDelete(item.id)}
                    className="bg-red-800 p-1 rounded cursor-pointer"
                  >
                    Borrar
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div>No hay items cargados</div>
      )}
    </div>
  );
};
