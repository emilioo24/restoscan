"use client";
import Header from "@/components/Header";
import Link from "next/link";
import { useState } from "react";

export default () => {
  const [table, setTable] = useState(1);

  return (
    <div>
      <form className="m-5 text-center">
        <label htmlFor="table">Número de mesa:</label>
        <br />
        <input
          className="p-2 rounded text-center"
          type="number"
          min={1}
          value={table}
          onChange={(e) => setTable(Number(e.target.value))}
        />
        <br />
        <br />
        <Link className="bg-gray-600 p-2 rounded hover:bg-gray-500" href={`/api/qr/${table}`}>Generar QR</Link>
      </form>
    </div>
  );
};
