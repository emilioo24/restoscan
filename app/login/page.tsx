"use client";
import InputField from "@/components/InputField";
import Notifications from "@/components/Notifications";
import { Button } from "@/components/ui/button";
import items from "@/lib/services/items";
import { useNotification } from "@/lib/store/useNotification";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter()
  const addNotification = useNotification((state) => state.addNotification);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await items.signIn({ email, password });
      if (res) {
        router.push("/admin")
      }
    } catch {
      addNotification(
        "El correo electrónico o la contraseña son incorrectos",
        true
      );
      setEmail("")
      setPassword("")
    }
  };

  return (
    <div>
      <Notifications />
      <h1 className="p-5 text-center">Ingresar como administrador</h1>
      <form onSubmit={login} className="mx-[35%]">
        <InputField
          title="Correo Electrónico"
          value={email}
          htmlFor="email"
          type="email"
          onChange={setEmail}
        />
        <br />
        <br />
        <InputField
          title="Contraseña"
          value={password}
          htmlFor="password"
          type="password"
          onChange={setPassword}
        />
        <br />
        <br />
        <Button className="bg-gray-600 rounded">Ingresar</Button>
      </form>
    </div>
  );
};
