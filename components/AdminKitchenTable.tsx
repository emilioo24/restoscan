interface Props {
  orderData: any;
  onComplete: (id: number) => void;
  onPay: (id: number) => void;
}

export default ({ orderData, onComplete, onPay }: Props) => {
  return (
    <table className="w-full border-collapse border border-white">
      <tbody>
        <tr className="bg-gray-800">
          <td className="border border-white p-2 text-center">N°</td>
          <td className="border border-white p-2 text-center">Mesa</td>
          <td className="border border-white p-2 text-center">Pedido</td>
          <td className="border border-white p-2 text-center">
            Notas adicionales
          </td>
          <td className="border border-white p-2 text-center">Hora creado</td>
          <td className="border border-white p-2 text-center">
            Hora completado
          </td>
          <td className="border border-white p-2 text-center">Estado</td>
          <td className="border border-white p-2 text-center">Total</td>
          <td className="border border-white p-2 text-center">Pago</td>
          <td className="border border-white p-2 text-center"></td>
          <td className="border border-white p-2 text-center"></td>
        </tr>

        {orderData.map((order: any) => (
          <tr key={order.id}>
            <td className="border border-white p-2 text-center">{order.id}</td>
            <td className="border border-white p-2 text-center">
              {order.table}
            </td>
            <td className="border border-white p-2 text-center">
              {order.items.map((i: any) => (
                <span key={i.id}>
                  <span>
                    - {i.name} x{i.quantity}
                  </span>
                  <br />
                </span>
              ))}
            </td>
            <td className="border border-white p-2 text-center">
              {order.note}
            </td>
            <td className="border border-white p-2 text-center">
              {order.created_at}
            </td>
            <td className="border border-white p-2 text-center">
              {order.completed_at}
            </td>
            <td className="border border-white p-2 text-center">
              {order.status === "in process" ? (
                <span className="text-yellow-500">En proceso</span>
              ) : (
                <span className="text-green-500">Completado</span>
              )}
            </td>
            <td className="border border-white p-2 text-center">
              $
              {order.items
                .reduce((sum: number, i: any) => {
                  const itemTotal = i.price * i.quantity;
                  return sum + itemTotal;
                }, 0)
                .toLocaleString("es-AR")}
            </td>
            <td className="border border-white p-2 text-center">
              {order.status_pay === "pending" ? (
                <span className="text-yellow-500">Pendiente</span>
              ) : (
                <span className="text-green-500">Pagado</span>
              )}
            </td>
            <td className="border border-white p-2 text-center">
              {order.status === "in process" ? (
                <span
                  onClick={() => onComplete(order.id)}
                  className="bg-blue-800 p-1 rounded cursor-pointer"
                >
                  Pedido listo
                </span>
              ) : (
                "-"
              )}
            </td>
            <td className="border border-white p-2 text-center">
              {order.status_pay === "pending" ? (
                <span
                  onClick={() => onPay(order.id)}
                  className="bg-violet-800 p-1 rounded cursor-pointer"
                >
                  Pedido pagado
                </span>
              ) : (
                "-"
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
