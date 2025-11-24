export default function Home() {
  return (
    <div>
      <div
        className="text-center p-5 rounded-4 shadow-lg mb-5"
        style={{ background: "linear-gradient(135deg, #d9b3ff, #f3e6ff)" }}
      >
        <h1 className="display-4 fw-bold mb-3" style={{ color: "#7a3db8" }}>
          Bienvenidos
        </h1>

        <p className="fs-4" style={{ color: "#5a2d82" }}>
          "Más que una página, un refugio para quienes amamos los libros."
        </p>

        <p className="mt-3 fs-5" style={{ color: "#4b2470" }}>
          ¿No sabes qué leer? Te ayudamos. Nuestra misión es conectar a cada lector con el libro perfecto.
          Explora nuestras listas temáticas, reseñas rápidas y artículos para encontrar esa lectura ideal.
        </p>

        <a
          href="/biblioteca"
          className="btn btn-lg mt-4 px-4 py-2 shadow"
          style={{ backgroundColor: "#b57bff", color: "white", borderRadius: "30px" }}
        >
          Explorar Biblioteca
        </a>
      </div>

      {/* Sección de destacados */}
      <div className="container text-center mt-5">
        <h2 className="fw-bold mb-4" style={{ color: "#7a3db8" }}>
          Recomendados del mes
        </h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow border-0" style={{ backgroundColor: "#f7e9ff" }}>
              <div className="card-body">
                <h5 className="card-title fw-bold" style={{ color: "#6b31a8" }}>
                  After
                </h5>
                <p className="card-text">
                  Una historia intensa de amor juvenil que conquistó a millones.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0" style={{ backgroundColor: "#f3ddff" }}>
              <div className="card-body">
                <h5 className="card-title fw-bold" style={{ color: "#6b31a8" }}>
                  Boulevard
                </h5>
                <p className="card-text">
                  Un romance triste y reflexivo que toca emociones profundas.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0" style={{ backgroundColor: "#eed2ff" }}>
              <div className="card-body">
                <h5 className="card-title fw-bold" style={{ color: "#6b31a8" }}>
                  Culpables
                </h5>
                <p className="card-text">
                  Drama, tensión y romance en una historia imposible de soltar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cita */}
      <div
        className="text-center mt-5 p-4"
        style={{ backgroundColor: "#f3e6ff", borderRadius: "15px" }}
      >
        <h3 style={{ color: "#7a3db8" }}>
          "Un lector vive mil vidas antes de morir."
        </h3>
      </div>
    </div>
  );
}

