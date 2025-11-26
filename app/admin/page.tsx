// LOGIN AND ADMIN PANEL PAGE

"use client";
import InputField from "@/components/InputField";
import Notifications from "@/components/Notifications";
import { Button } from "@/components/ui/button";
import items from "@/lib/services/items";
import { useNotification } from "@/lib/store/useNotification";
import Link from "next/link";
import { useEffect, useState } from "react";

export default () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [session, setSession] = useState(null);
  const addNotification = useNotification((state) => state.addNotification);

  const verifySession = async () => {
    const res = await items.getSession();
    if (res) {
      setSession(res);
    }
  };

  useEffect(() => {
    verifySession();
  }, []);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await items.singIn({ email, password });
      setSession(res.session);
    } catch {
      addNotification(
        "El correo electrónico o la contraseña son incorrectos",
        true
      );
    }
  };

  const logOut = async () => {
    await items.singOut();
    setSession(null);
  };

  return (
    <>
      {session ? (
        <div className="mx-[30%]">
          <h1 className="p-2 text-xl text-center">Admin</h1>
          <header className="flex justify-around">
            <Link href={"/menu"}>Menu</Link>
            <Link href={"/admin/crud"}>Items</Link>
            <Link href={"/admin/tables"}>Mesas</Link>
            <Link href={"/admin/kitchen"}>Cocina</Link>
            <span className="cursor-pointer" onClick={logOut}>
              Salir
            </span>
          </header>
        </div>
      ) : (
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
      )}
    </>
  );
};
