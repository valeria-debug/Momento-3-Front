import pedidos from "../data/pedidos";

export default function Pedido() {
  return (
    <div>
      <h1>Pedidos</h1>

      {pedidos.map((p) => (
        <div key={p.id}>
          <h3>{p.cliente}</h3>
          <p>Producto: {p.producto}</p>
          <p>Cantidad: {p.cantidad}</p>
          <p>Total: ${p.total}</p>
          <p>Estado: {p.estado}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}