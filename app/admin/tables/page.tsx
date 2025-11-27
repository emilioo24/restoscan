"use client";
import AdminLeftHeader from "@/components/AdminLeftHeader";
import AdminTopHeader from "@/components/AdminTopHeader";
import InputField from "@/components/InputField";
import Notifications from "@/components/Notifications";
import { Button } from "@/components/ui/button";
import items from "@/lib/services/items";
import { useNotification } from "@/lib/store/useNotification";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Table {
  id: number;
  number: number;
  area: string;
  status: string;
  capacity: number;
  qr: string;
}

export default () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [number, setNumber] = useState(0);
  const [area, setArea] = useState("");
  const [capacity, setCapacity] = useState(0);
  const [status, setStatus] = useState("");
  const addNotification = useNotification((state) => state.addNotification);

  const getAllTables = async () => {
    try {
      const res = await items.getAll("Tables");
      if (!res) {
        addNotification("Error al leer las mesas", true);
      }
      setTables(res);
    } catch {
      addNotification("Error al conectar con el servidor", true);
    }
  };

  useEffect(() => {
    getAllTables();
  }, []);

  const insertTable = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const body = {
        number,
        area,
        status,
        capacity,
        db: "Tables"
      };
      const res = await items.upsert(body);
      if (!res) {
        addNotification("Error al insertar", true);
      }
      addNotification("Mesa guardada con éxito", false);
      setTables((prevData) => {
        const updated = res[0];
        const exists = prevData.some((t) => t.number === updated.number);
        if (exists) {
          return prevData.map((t) =>
            t.number === updated.number ? updated : t
          );
        }
        return [...prevData, updated];
      });
      setNumber(0)
      setArea("")
      setCapacity(0)
      setStatus("")
    } catch {
      addNotification("Error con el servidor", true);
    }
  };

  const deleteTables = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar esta mesa?")) return;

    try {
      const res = await items.deleteOne(id, "Tables");
      if (!res) throw new Error("Error al eliminar");
      addNotification("Mesa eliminada exitosamente", false);
      setTables(tables.filter((table) => table.id !== id));
    } catch (error) {
      addNotification("Error al eliminar la mesa", true);
    }
  };

  const handleEdit = async (id: number) => {
    try {
      const res = await items.getOne(id, "Tables");
      if (res) {
        setNumber(res.number);
        setArea(res.area);
        setCapacity(res.capacity);
        setStatus(res.status);
      }
    } catch {
      addNotification("Error al leer la mesa", true);
    }
  };

  return (
    <>
      <Notifications />
      <AdminTopHeader />
      <div className="flex justify-between">
        <div>
          <AdminLeftHeader />
        </div>
        <div className="w-full mx-2 pt-5">
          <form className="mx-[35%]" onSubmit={insertTable}>
            <h1>Crea una nueva mesa</h1>
            <br />
            <InputField
              title="Número de mesa"
              value={number}
              htmlFor="number"
              type="number"
              onChange={setNumber}
            />
            <br />
            <InputField
              title="Zona o area"
              value={area}
              htmlFor="area"
              type="text"
              onChange={setArea}
            />
            <br />
            <InputField
              title="Capacidad de sillas"
              value={capacity}
              htmlFor="capacity"
              type="number"
              onChange={setCapacity}
            />
            <br />
            <label htmlFor="status">Disponibilidad</label>
            <br />
            <select
              onChange={(e) => setStatus(e.target.value)}
              value={status}
              className="w-full rounded-xl p-2"
              id="status"
            >
              <option value="">-</option>
              <option value="available">Disponible</option>
              <option value="not available">Ocupada</option>
              <option value="out of service">Fuera de servicio</option>
            </select>
            <br />
            <br />
            <div className="text-center">
              <Button className="bg-gray-800 rounded">Guardar</Button>
            </div>
          </form>

          <br />
          <br />
          <table className="w-full mb-5 border-collapse border border-white">
            <tbody>
              <tr className="bg-gray-800">
                <td className="border border-white p-2 text-center">
                  N° de mesa
                </td>
                <td className="border border-white p-2 text-center">Zona</td>
                <td className="border border-white p-2 text-center">
                  Disponibilidad
                </td>
                <td className="border border-white p-2 text-center">
                  Capacidad
                </td>
                <td className="border border-white p-2 text-center">QR</td>
                <td className="border border-white p-2 text-center"></td>
                <td className="border border-white p-2 text-center"></td>
              </tr>
              {tables.map((table) => (
                <tr key={table.id}>
                  <td className="border border-white p-2 text-center">
                    {table.number}
                  </td>
                  <td className="border border-white p-2 text-center">
                    {table.area}
                  </td>
                  <td className="border border-white p-2 text-center">
                    {table.status === "available" ? (
                      <span className="text-green-500">Disponible</span>
                    ) : table.status === "out of service" ? (
                      <span className="text-red-500">No disponible</span>
                    ) : (
                      <span className="text-yellow-500">Ocupado</span>
                    )}
                  </td>
                  <td className="border border-white p-2 text-center">
                    {table.capacity}
                  </td>
                  <td className="border border-white p-2 text-center">
                    <Link
                      className="bg-blue-800 rounded p-1"
                      href={`/api/qr/${table.number}`}
                    >
                      Descargar
                    </Link>
                  </td>
                  <td className="border border-white p-2 text-center">
                    <span
                      className="bg-yellow-800 rounded p-1 cursor-pointer"
                      onClick={() => handleEdit(table.id)}
                    >
                      Editar
                    </span>
                  </td>
                  <td className="border border-white p-2 text-center">
                    <span
                      className="bg-red-800 rounded p-1 cursor-pointer"
                      onClick={() => deleteTables(table.id)}
                    >
                      Borrar
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
