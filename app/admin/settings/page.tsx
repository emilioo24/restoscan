"use client";
import AdminLeftHeader from "@/components/AdminLeftHeader";
import AdminTopHeader from "@/components/AdminTopHeader";
import InputField from "@/components/InputField";
import Notifications from "@/components/Notifications";
import { Button } from "@/components/ui/button";
import items from "@/lib/services/items";
import { useNotification } from "@/lib/store/useNotification";
import { useEffect, useState } from "react";

export default () => {
  const [id, setId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const addNotification = useNotification((state) => state.addNotification);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await items.getAll("Settings");
        if (res && res.length > 0) {
          const s = res[0];
          setId(s.id);
          setName(s.name || "");
          setPhone(s.phone || "");
          setEmail(s.email || "");
          setAddress(s.address || "");
        }
      } catch {
        addNotification("Error al cargar los ajustes", true);
      }
    };
    load();
  }, []);

  const Send = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const body = {
        id: id ?? 1,
        name,
        phone,
        email,
        address,
        db: "Settings",
      };
      const res = await items.upsert(body);
      if (res) {
        setId(res[0].id);
        addNotification("Ajustes guardados con éxito", false);
      }
    } catch {
      addNotification("Error al guardar los ajustes", true);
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
        <div className="w-full mx-[30%]">
          <h1 className="pt-5 text-xl">Ajustes del restaurante</h1>
          <form className="pt-5" onSubmit={Send}>
            <InputField
              title="Nombre del restaurante"
              value={name}
              htmlFor="name"
              type="text"
              onChange={setName}
            />
            <br />
            <InputField
              title="Número de teléfono"
              value={phone}
              htmlFor="phone"
              type="text"
              onChange={setPhone}
            />
            <br />
            <InputField
              title="Correo electrónico"
              value={email}
              htmlFor="email"
              type="text"
              onChange={setEmail}
            />
            <br />
            <InputField
              title="Dirección"
              value={address}
              htmlFor="address"
              type="text"
              onChange={setAddress}
            />
            <br />
            <br />
            <Button className="bg-gray-800 rounded">Guardar</Button>
          </form>
        </div>
      </div>
    </>
  );
};
