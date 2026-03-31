import { useOrderStore } from "@/lib/store/useOrderStore";
import { Button } from "./ui/button";
import { useState } from "react";
import { useNotification } from "@/lib/store/useNotification";
import items from "@/lib/services/items";
import { useParams } from "next/navigation";
import InputField from "./InputField";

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
    const pad = (n: number) => n.toString().padStart(2, "0");
    const currentHour = `${pad(currentDay.getHours())}:${pad(currentDay.getMinutes())}`;

    const order = {
      table,
      note,
      items: itemsArray,
      created_at: currentHour,
      status_pay: "pending",
      db: "Orders"
    };
    try {
      const res = await items.upsert(order);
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
          <InputField
            title="Notas adicionales:"
            value={note}
            htmlFor="note"
            type="text"
            onChange={setNote}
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
