import Link from "next/link";

export default () => {
  return (
    <nav>
      <Link className="link-left-header" href={"/admin"}>
        Panel
      </Link>
      <Link className="link-left-header" href={"/admin/crud"}>
        Inventario
      </Link>
      <Link className="link-left-header" href={"/admin/tables"}>
        Mesas
      </Link>
      <Link
        className="link-left-header"
        target="_blank"
        href={"/admin/kitchen"}
      >
        Cocina →
      </Link>
      <Link className="link-left-header" href={"/admin/reservations"}>
        Reservas
      </Link>
      <Link className="link-left-header" href={"/admin/pos"}>
        POS
      </Link>
      <Link className="link-left-header" href={"/admin/settings"}>
        Ajustes
      </Link>
    </nav>
  );
};
