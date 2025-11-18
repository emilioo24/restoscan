interface FoodItem {
    id: string | number
    name: string
    description: string
    price: number
    category: string
}

interface CategoriesProps {
    title: string
    food: FoodItem[]
}

export default ({ title, food }: CategoriesProps) => {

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
                                    <button onClick={() => {}}>+</button>
                                    <input 
                                        className="w-10 text-center" 
                                        readOnly={true} 
                                        value={0} 
                                    />
                                    <button onClick={() => {}}>-</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </section>
    )
}