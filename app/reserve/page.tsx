"use client";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import InputField from "@/components/InputField";
import Notifications from "@/components/Notifications";
import { Button } from "@/components/ui/button";
import items from "@/lib/services/items";
import { useNotification } from "@/lib/store/useNotification";
import { useState } from "react";

export default () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState(2);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const addNotification = useNotification((state) => state.addNotification);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date || !time) {
      addNotification("Completa todos los campos obligatorios", true);
      return;
    }
    try {
      const pad = (n: number) => n.toString().padStart(2, "0");
      const now = new Date();
      const created_at = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const body = {
        name,
        phone,
        date,
        time,
        people,
        note,
        status: "pending",
        created_at,
        db: "Reservations",
      };
      const res = await items.upsert(body);
      if (res) {
        setSent(true);
      }
    } catch {
      addNotification("Error al enviar la reserva", true);
    }
  };

  return (
    <div className="default">
      <Notifications />
      <Header />
      <main className="mx-auto w-full max-w-md px-4 py-10">
        {sent ? (
          <div className="text-center">
            <h1 className="text-2xl mb-2">¡Reserva enviada!</h1>
            <p className="text-gray-400">
              Te contactaremos al {phone} para confirmar tu reserva.
            </p>
          </div>
        ) : (
          <>
            <h1 className="text-2xl mb-6">Hacer una reserva</h1>
            <form onSubmit={submit} className="flex flex-col gap-4">
              <InputField
                title="Nombre completo *"
                value={name}
                htmlFor="name"
                type="text"
                onChange={setName}
              />
              <InputField
                title="Teléfono *"
                value={phone}
                htmlFor="phone"
                type="text"
                onChange={setPhone}
              />
              <div>
                <label htmlFor="date" className="block text-sm mb-1">Fecha *</label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl p-2 bg-transparent border border-gray-600"
                  required
                />
              </div>
              <div>
                <label htmlFor="time" className="block text-sm mb-1">Hora *</label>
                <input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl p-2 bg-transparent border border-gray-600"
                  required
                />
              </div>
              <div>
                <label htmlFor="people" className="block text-sm mb-1">Número de personas</label>
                <input
                  id="people"
                  type="number"
                  min={1}
                  max={20}
                  value={people}
                  onChange={(e) => setPeople(Number(e.target.value))}
                  className="w-full rounded-xl p-2 bg-transparent border border-gray-600"
                />
              </div>
              <InputField
                title="Notas adicionales"
                value={note}
                htmlFor="note"
                type="text"
                onChange={setNote}
              />
              <Button className="bg-gray-700 rounded mt-2">Enviar reserva</Button>
            </form>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};
