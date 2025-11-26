"use client";
import AdminLeftHeader from "@/components/AdminLeftHeader";
import AdminTopHeader from "@/components/AdminTopHeader";
import InputField from "@/components/InputField";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const Send = () => {};

  return (
    <>
      <AdminTopHeader />
      <div className="flex justify-between">
        <div>
          <AdminLeftHeader />
        </div>
        <div className="w-full mx-[30%]">
          <form className="pt-5" onSubmit={Send}>
            <InputField
              title="Nombre"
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
