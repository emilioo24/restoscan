"use client";
import InputField from "@/components/InputField";
import { Button } from "@/components/ui/button";
import items from "@/lib/services/items";
import { useState } from "react";

export default () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await items.singIn({ email, password })
    console.log(res)
  };

  return (
    <div>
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
