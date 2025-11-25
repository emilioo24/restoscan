// ADMIN HOME PAGE

import Link from "next/link";
export default () => {
  return (
    <div className="mx-[30%]">
      <h1 className="p-2 text-xl text-center">Admin</h1>
      <header className="flex justify-around">
        <Link href={"/menu"}>Menu</Link>
        <Link href={"/admin/crud"}>Items</Link>
        <Link href={"/admin/tables"}>Mesas</Link>
        <Link href={"/admin/kitchen"}>Cocina</Link>
      </header>
    </div>
  );
};
