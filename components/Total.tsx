import { useOrderStore } from "@/store/useOrderStore"

export default () => {
    const items = useOrderStore((state) => state.items)
    
    const itemsArray = Object.values(items)
    
    const total = itemsArray.reduce((sum, item) => {
        return sum + (item.price * item.quantity)
    }, 0)
    
    return (
        <div className="mt-10">
            {
                itemsArray.map((item) => (
                    <div className="flex justify-between" key={item.id}>
                        <span>{item.name}</span>
                        <span>${item.price.toLocaleString("es-AR")} x{item.quantity} </span>
                    </div>
                ))
            }
            <div className="flex justify-between">
                <h1 className="text-xl">Total</h1>
                <h1 className="text-xl font-bold">
                    ${total.toLocaleString("es-AR")}
                </h1>
            </div>
            <br />
            {
                itemsArray.length > 0 ? (
                    <div>
                        <button>Realizar pedido</button>
                    </div>
                ) : (
                    <div>
                        Añada algún plato a su pedido
                    </div>
                )
            }
        </div>
    )
}