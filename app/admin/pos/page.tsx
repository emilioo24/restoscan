"use client";
import AdminLeftHeader from "@/components/AdminLeftHeader";
import AdminTopHeader from "@/components/AdminTopHeader";
import Notifications from "@/components/Notifications";
import { Button } from "@/components/ui/button";
import items from "@/lib/services/items";
import { useNotification } from "@/lib/store/useNotification";
import { useEffect, useState } from "react";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Table {
  id: number;
  number: number;
  area: string;
}

export default () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [tables, setTables] = useState<Table[]>([]);
  const [cart, setCart] = useState<Record<number, CartItem>>({});
  const [selectedTable, setSelectedTable] = useState<number | "">("");
  const [note, setNote] = useState("");
  const addNotification = useNotification((state) => state.addNotification);

  useEffect(() => {
    const load = async () => {
      try {
        const [menu, tbls] = await Promise.all([
          items.getAll("Menu"),
          items.getAll("Tables"),
        ]);
        setMenuItems((menu || []).filter((i: MenuItem & { visibility: string }) => i.visibility === "available"));
        setTables(tbls || []);
      } catch {
        addNotification("Error al cargar los datos", true);
      }
    };
    load();
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: (prev[item.id]?.quantity || 0) + 1,
      },
    }));
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => {
      const current = prev[id];
      if (!current || current.quantity <= 1) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }
      return { ...prev, [id]: { ...current, quantity: current.quantity - 1 } };
    });
  };

  const cartItems = Object.values(cart);
  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const categories = [...new Set(menuItems.map((i) => i.category))];

  const submitOrder = async () => {
    if (!selectedTable) {
      addNotification("Selecciona una mesa", true);
      return;
    }
    if (cartItems.length === 0) {
      addNotification("Agrega al menos un item", true);
      return;
    }
    try {
      const pad = (n: number) => n.toString().padStart(2, "0");
      const now = new Date();
      const created_at = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const body = {
        table: selectedTable,
        note,
        items: cartItems,
        created_at,
        status: "in process",
        status_pay: "pending",
        db: "Orders",
      };
      const res = await items.upsert(body);
      if (res) {
        setCart({});
        setNote("");
        setSelectedTable("");
        addNotification("Pedido enviado con éxito", false);
      }
    } catch {
      addNotification("Error al enviar el pedido", true);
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
        <div className="w-full m-2 flex gap-4">
          {/* Menú */}
          <div className="flex-1">
            <h1 className="p-2 text-xl">POS — Crear pedido</h1>
            {categories.map((cat) => (
              <div key={cat} className="mb-4">
                <h2 className="uppercase text-sm text-gray-400 mb-2">{cat}</h2>
                <table className="w-full">
                  <tbody>
                    {menuItems
                      .filter((i) => i.category === cat)
                      .map((item) => (
                        <tr key={item.id} className="border-b border-gray-700">
                          <td className="p-2">
                            <span>{item.name}</span>
                            <p className="text-xs text-gray-400">{item.description}</p>
                          </td>
                          <td className="p-2 text-right">${item.price.toLocaleString("es-AR")}</td>
                          <td className="p-2 text-right">
                            <button
                              className="px-2 mx-1 bg-green-600 rounded"
                              onClick={() => addToCart(item)}
                            >
                              <b>+</b>
                            </button>
                            <input
                              className="w-8 text-center bg-black"
                              value={cart[item.id]?.quantity || 0}
                              readOnly
                            />
                            <button
                              className="px-2 mx-1 bg-red-600 rounded"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <b>-</b>
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>

          {/* Resumen */}
          <div className="w-64 shrink-0 pt-12">
            <div className="bg-gray-800 p-4 rounded">
              <h2 className="text-lg mb-3">Resumen</h2>

              <label className="text-sm block mb-1">Mesa</label>
              <select
                className="w-full rounded p-2 mb-3 bg-gray-700"
                value={selectedTable}
                onChange={(e) => setSelectedTable(Number(e.target.value) || "")}
              >
                <option value="">— Seleccionar —</option>
                {tables.map((t) => (
                  <option key={t.id} value={t.number}>
                    Mesa {t.number} {t.area ? `(${t.area})` : ""}
                  </option>
                ))}
              </select>

              {cartItems.length === 0 ? (
                <p className="text-gray-400 text-sm">Sin items</p>
              ) : (
                <>
                  {cartItems.map((i) => (
                    <div key={i.id} className="flex justify-between text-sm mb-1">
                      <span>{i.name} x{i.quantity}</span>
                      <span>${(i.price * i.quantity).toLocaleString("es-AR")}</span>
                    </div>
                  ))}
                  <div className="flex justify-between font-bold mt-2 border-t border-gray-600 pt-2">
                    <span>Total</span>
                    <span>${total.toLocaleString("es-AR")}</span>
                  </div>
                </>
              )}

              <label className="text-sm block mt-3 mb-1">Notas</label>
              <input
                className="w-full rounded p-2 bg-gray-700 text-sm"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Notas adicionales..."
              />

              <Button
                className="w-full mt-4 bg-blue-700 rounded"
                onClick={submitOrder}
              >
                Enviar pedido
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
