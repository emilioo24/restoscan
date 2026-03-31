"use client";
import AdminLeftHeader from "@/components/AdminLeftHeader";
import AdminTopHeader from "@/components/AdminTopHeader";
import Notifications from "@/components/Notifications";
import items from "@/lib/services/items";
import { useNotification } from "@/lib/store/useNotification";
import { useEffect, useState } from "react";

interface Reservation {
  id: number;
  name: string;
  phone: string;
  date: string;
  time: string;
  people: number;
  note: string;
  status: string;
  created_at: string;
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending: { label: "Pendiente", color: "text-yellow-500" },
  confirmed: { label: "Confirmada", color: "text-green-500" },
  cancelled: { label: "Cancelada", color: "text-red-500" },
};

export default () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const addNotification = useNotification((state) => state.addNotification);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const res = await items.getAll("Reservations");
      setReservations(res || []);
    } catch {
      addNotification("Error al cargar las reservas", true);
    }
  };

  const handleStatus = async (id: number, status: string) => {
    try {
      const res = await items.update({ db: "Reservations", id, status });
      if (res) {
        setReservations((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status } : r))
        );
        addNotification("Reserva actualizada", false);
      }
    } catch {
      addNotification("Error al actualizar la reserva", true);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar esta reserva?")) return;
    try {
      await items.deleteOne(id, "Reservations");
      setReservations((prev) => prev.filter((r) => r.id !== id));
      addNotification("Reserva eliminada", false);
    } catch {
      addNotification("Error al eliminar la reserva", true);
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
        <div className="w-full m-2">
          <h1 className="p-2 text-xl">Reservas</h1>
          {reservations.length === 0 ? (
            <p className="p-4 text-gray-400">No hay reservas registradas.</p>
          ) : (
            <table className="w-full border-collapse border border-white">
              <tbody>
                <tr className="bg-gray-800">
                  <td className="border border-white p-2 text-center">N°</td>
                  <td className="border border-white p-2 text-center">Nombre</td>
                  <td className="border border-white p-2 text-center">Teléfono</td>
                  <td className="border border-white p-2 text-center">Fecha</td>
                  <td className="border border-white p-2 text-center">Hora</td>
                  <td className="border border-white p-2 text-center">Personas</td>
                  <td className="border border-white p-2 text-center">Nota</td>
                  <td className="border border-white p-2 text-center">Estado</td>
                  <td className="border border-white p-2 text-center" colSpan={3}></td>
                </tr>
                {reservations.map((r) => {
                  const s = STATUS_LABELS[r.status] ?? STATUS_LABELS.pending;
                  return (
                    <tr key={r.id}>
                      <td className="border border-white p-2 text-center">{r.id}</td>
                      <td className="border border-white p-2 text-center">{r.name}</td>
                      <td className="border border-white p-2 text-center">{r.phone}</td>
                      <td className="border border-white p-2 text-center">{r.date}</td>
                      <td className="border border-white p-2 text-center">{r.time}</td>
                      <td className="border border-white p-2 text-center">{r.people}</td>
                      <td className="border border-white p-2 text-center">{r.note || "-"}</td>
                      <td className={`border border-white p-2 text-center ${s.color}`}>{s.label}</td>
                      <td className="border border-white p-2 text-center">
                        {r.status !== "confirmed" && (
                          <span
                            onClick={() => handleStatus(r.id, "confirmed")}
                            className="bg-green-800 p-1 rounded cursor-pointer text-sm"
                          >
                            Confirmar
                          </span>
                        )}
                      </td>
                      <td className="border border-white p-2 text-center">
                        {r.status !== "cancelled" && (
                          <span
                            onClick={() => handleStatus(r.id, "cancelled")}
                            className="bg-yellow-800 p-1 rounded cursor-pointer text-sm"
                          >
                            Cancelar
                          </span>
                        )}
                      </td>
                      <td className="border border-white p-2 text-center">
                        <span
                          onClick={() => handleDelete(r.id)}
                          className="bg-red-800 p-1 rounded cursor-pointer text-sm"
                        >
                          Borrar
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};
