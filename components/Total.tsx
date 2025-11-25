import { useOrderStore } from "@/lib/store/useOrderStore";
import { Button } from "./ui/button";
import { useState } from "react";
import { useNotification } from "@/lib/store/useNotification";
import items from "@/lib/services/items";
import { useParams } from "next/navigation";

export default () => {
  const itemsData = useOrderStore((state) => state.items);
  const clearItems = useOrderStore((state) => state.clear);
  const addNotification = useNotification((state) => state.addNotification);
  const [note, setNote] = useState("");

  const { table } = useParams();

  const itemsArray = Object.values(itemsData);

  const total = itemsArray.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const SendOrder = async () => {
    const currentDay = new Date();
    const currentHour = `${currentDay.getHours()}:${currentDay.getMinutes()}`

    const order = {
      table,
      note,
      items: itemsArray,
      created_at: currentHour,
      status_pay: "pending"
    };
    try {
      const res = await items.insertOrder(order);
      if (res) {
        setNote("");
        addNotification("Su pedido ha sido enviado con éxito", false);
        clearItems();
      }
    } catch {
      addNotification("Error al realizar el pedido", true);
    }
  };

  return (
    <div className="mt-10">
      {itemsArray.map((item) => (
        <div className="flex justify-between" key={item.id}>
          <span>{item.name}</span>
          <span>
            ${item.price.toLocaleString("es-AR")} x{item.quantity}{" "}
          </span>
        </div>
      ))}
      <div className="flex justify-between">
        <h1 className="text-xl">Total</h1>
        <h1 className="text-xl font-bold">${total.toLocaleString("es-AR")}</h1>
      </div>
      <br />
      {itemsArray.length > 0 ? (
        <div>
          <label htmlFor="note">Notas adicionales:</label>
          <br />
          <input
            className="w-full p-2 rounded"
            id="note"
            value={note}
            placeholder="Quiero la hamburguesa sin pepino..."
            onChange={(e) => setNote(e.target.value)}
          />
          <br />
          <br />
          <div className="text-center">
            <Button onClick={SendOrder} className="bg-gray-600 rounded">
              Realizar pedido
            </Button>
          </div>
        </div>
      ) : (
        <div>Añada algún item a su pedido</div>
      )}
    </div>
  );
};
