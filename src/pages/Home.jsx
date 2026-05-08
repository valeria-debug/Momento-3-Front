export default function Inicio() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "50px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          width: "700px",
        }}
      >
        <h1
          style={{
            fontSize: "50px",
            color: "#764ba2",
            marginBottom: "20px",
          }}
        >
          👗 Fashion Flow
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#444",
            marginBottom: "30px",
          }}
        >
          Bienvenido a Fashion Flow.
          <br />
          Moda con estilo, elegancia y personalidad.
        </p>

        <button
          style={{
            background: "#764ba2",
            color: "white",
            border: "none",
            padding: "15px 35px",
            fontSize: "18px",
            borderRadius: "10px",
            cursor: "pointer",
            marginRight: "15px",
          }}
        >
          Ver Colección
        </button>

        <button
          style={{
            background: "#222",
            color: "white",
            border: "none",
            padding: "15px 35px",
            fontSize: "18px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Comprar Ahora
        </button>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "40px",
            color: "#555",
            fontSize: "18px",
          }}
        >
          <div> Tendencia</div>
          <div>Envíos rápidos</div>
          <div>Calidad premium</div>
        </div>
      </div>
    </div>
  );
}