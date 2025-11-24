import { create } from "zustand";
import { persist } from "zustand/middleware";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface OrderStore {
  items: Record<string | number, OrderItem>;
  addItem: (item: Omit<OrderItem, "quantity">) => void;
  decrease: (id: number) => void;
  clear: () => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      items: {},

      // AÑADE EL PLATO AL LOCALESTORAGE
      addItem: (item) => {
        const items = get().items;

        if (items[item.id]) {
          // Si ya existe, aumenta la cantidad pedida
          items[item.id].quantity += 1;
        } else {
          // si no existe, lo añade
          items[item.id] = { ...item, quantity: 1 };
        }

        set({ items: { ...items } });
      },

      // DISMINUYE LA CANTIDAD PEDIDA
      decrease: (id) => {
        const items = get().items;
        if (!items[id]) return;

        if (items[id].quantity > 1) {
          items[id].quantity -= 1;
        } else {
          delete items[id]; // Si llega a 0 lo elimina del pedido
        }

        set({ items: { ...items } });
      },

      // LIMPIA TODO EL PEDIDO
      clear: () => set({ items: {} }),
    }),
    { name: "OrderStore" }
  )
);
