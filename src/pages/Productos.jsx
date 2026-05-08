import productos from "../data/productos";

export default function Producto() {
  return (
    <div>
      <h1>Lista de Productos</h1>

      {productos.map((p) => (
        <div key={p.id}>
          <h2>{p.nombre}</h2>
          <p>Precio: ${p.precio}</p>
          <p>Categoría: {p.categoria}</p>
          <p>Talla: {p.talla}</p>
          <p>Color: {p.color}</p>
          <p>Stock: {p.stock}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}