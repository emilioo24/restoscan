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
  const [username, setUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const addNotification = useNotification((state) => state.addNotification);

  useEffect(() => {
    const load = async () => {
      try {
        const session = await items.getSession();
        if (session?.user) setUsername(session.user as string);
      } catch {
        // session may not be available
      }
    };
    load();
  }, []);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      addNotification("Las contraseñas no coinciden", true);
      return;
    }
    if (newPassword.length < 6) {
      addNotification("La contraseña debe tener al menos 6 caracteres", true);
      return;
    }
    try {
      await items.changePassword(newPassword);
      addNotification("Contraseña actualizada con éxito", false);
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      addNotification("Error al actualizar la contraseña", true);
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
          <h1 className="pt-5 text-xl">Mi cuenta</h1>
          <div className="pt-5">
            <p className="text-sm text-gray-400 mb-1">Usuario</p>
            <p className="p-2 bg-gray-800 rounded">{username || "Cargando..."}</p>
          </div>
          <form className="pt-8" onSubmit={handleChangePassword}>
            <h2 className="text-lg mb-4">Cambiar contraseña</h2>
            <InputField
              title="Nueva contraseña"
              value={newPassword}
              htmlFor="newPassword"
              type="password"
              onChange={setNewPassword}
            />
            <br />
            <InputField
              title="Confirmar nueva contraseña"
              value={confirmPassword}
              htmlFor="confirmPassword"
              type="password"
              onChange={setConfirmPassword}
            />
            <br />
            <br />
            <Button className="bg-gray-800 rounded">Actualizar contraseña</Button>
          </form>
        </div>
      </div>
    </>
  );
};
