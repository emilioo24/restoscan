export default async () => {
    return (
        <div>
            <h1 className="p-2 text-xl">Pedidos</h1>
            <table className="w-full border-collapse border border-white">
                <tbody>
                    <tr className="bg-gray-800">
                        <td>N°</td>
                        <td>Pedido</td>
                        <td>Hora</td>
                        <td>Estado</td>
                    </tr>

                </tbody>
            </table>
        </div>
    )
}