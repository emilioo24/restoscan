"use client"
import items from "@/lib/services/items";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default () => {
  const router = useRouter();

  const logOut = async () => {
    await items.signOut();
    router.push("/login");
  };

  return (
    <header className="bg-gray-800 flex justify-between p-5">
      <div>
        <h1>RestoScan</h1>
      </div>
      <div>
        <Link className="p-2" href={"/admin/account"}>Cuenta</Link>
        <span className="p-2 cursor-pointer" onClick={logOut}>
          Salir
        </span>
      </div>
    </header>
  );
};
