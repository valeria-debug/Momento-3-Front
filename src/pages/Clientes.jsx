import clientes from "../data/clientes";

export default function Cliente() {
  return (
    <div>
      <h1>Clientes</h1>

      {clientes.map((c) => (
        <div key={c.id}>
          <h3>{c.nombre}</h3>
          <p>Correo: {c.correo}</p>
          <p>Teléfono: {c.telefono}</p>
          <p>Ciudad: {c.ciudad}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}