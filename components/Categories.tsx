import { useOrderStore } from "@/lib/store/useOrderStore";

interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
}

interface Props {
  title: string;
  food: Item[];
}

export default ({ title, food }: Props) => {
  const items = useOrderStore((state) => state.items);
  const addItem = useOrderStore((state) => state.addItem);
  const decrease = useOrderStore((state) => state.decrease);

  return (
    <section className="pt-5">
      <h2 className={`uppercase ${title}`}>{title}</h2>

      <table className="w-full">
        <tbody>
          {food.map((f) => (
            <tr key={f.id}>
              <td>
                {f.name}
                <p className="text-xs">{f.description}</p>
              </td>
              <td className="text-right">${f.price.toLocaleString("es-AR")}</td>
              <td className="text-right">
                <button
                  className="px-2 mx-2 bg-green-600 rounded"
                  onClick={() =>
                    addItem({ id: f.id, name: f.name, price: f.price })
                  }
                >
                  <b>+</b>
                </button>

                <input
                  className="w-10 text-center bg-black"
                  value={items[f.id]?.quantity || 0}
                  readOnly
                />

                <button
                  className="px-2 mx-2 bg-red-600 rounded"
                  onClick={() => decrease(f.id)}
                >
                  <b>-</b>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
