import { useOrderStore } from "@/store/useOrderStore"

interface Item {
    id: number
    name: string
    description: string
    price: number
    category: string
}

interface Props {
    title: string
    food: Item[]
}

export default ({ title, food }: Props) => {
    const items = useOrderStore((state: any) => state.items)
    const addItem = useOrderStore((state: any) => state.addItem)
    const decrease = useOrderStore((state: any) => state.decrease)

    return (
        <section className="pt-5">
            <h2 className={`uppercase ${title}`}>{title}</h2>

            <table className="w-full">
                <tbody>
                    {
                        food.map((f) => (
                            <tr key={f.id}>
                                <td>
                                    {f.name}
                                    <p className="text-xs">{f.description}</p>
                                </td>
                                <td className="text-right">
                                    ${f.price.toLocaleString("es-AR")}
                                </td>
                                <td className="text-right">
                                    <button onClick={() => addItem({ id: f.id, name: f.name, price: f.price })}>+</button>

                                    <input className="w-10 text-center" value={items[f.id]?.quantity || 0} readOnly />

                                    <button onClick={() => decrease(f.id)}>-</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </section>
    )
}