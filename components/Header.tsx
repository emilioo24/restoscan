import Link from "next/link";

export default () => {
  return (
    <header>
      <ul className="flex justify-center">
        <li className="p-2">
          <Link href={"/"}>Inicio</Link>
        </li>
        <li className="p-2">
          <Link href={"/reserve"}>Reservar</Link>
        </li>
      </ul>
    </header>
  );
};
