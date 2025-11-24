export default function AcercaDe() {
  return (
    <div className="container py-4">
      <h2 className="text-4xl fw-bold mb-4" style={{ color: "#8b5cf6" }}>
        Acerca de Nosotros
      </h2>

      <p className="fs-5 mb-4">
        Bienvenido a <strong>Biblioteca React</strong>, un espacio creado para lectores,
        soñadores y amantes de historias que nos hacen sentir, imaginar y vivir nuevas vidas.
      </p>

      <div className="p-4 rounded shadow-sm" style={{ backgroundColor: "#f3e8ff" }}>
        <h3 className="fw-bold mb-3" style={{ color: "#7c3aed" }}>Nuestra Misión</h3>
        <p>
          Queremos acercarte a libros que conecten contigo. Historias que te hagan reír, llorar,
          emocionarte o reflexionar. Aquí encontrarás recomendaciones, descripciones claras y
          contenido pensado especialmente para ayudarte a encontrar tu próxima lectura favorita.
        </p>
      </div>

      <div className="mt-4 p-4 rounded shadow-sm" style={{ backgroundColor: "#ede9fe" }}>
        <h3 className="fw-bold mb-3" style={{ color: "#6d28d9" }}>¿Por qué hicimos este sitio?</h3>
        <p>
          Porque sabemos que buscar un buen libro puede ser difícil. Hay miles de historias
          increíbles esperando ser descubiertas, así que decidimos crear un espacio sencillo,
          bonito y organizado donde puedas encontrar las mejores obras juveniles y populares.
        </p>
      </div>

      <div className="mt-4 p-4 rounded shadow-sm" style={{ backgroundColor: "#e9d5ff" }}>
        <h3 className="fw-bold mb-3" style={{ color: "#5b21b6" }}>Lo que ofrecemos</h3>
        <ul className="fs-5">
          <li>✨ Reseñas rápidas y claras</li>
          <li>📚 Selección de libros populares de Wattpad</li>
          <li>🎯 Recomendaciones pensadas para ti</li>
          <li>📝 Descripciones fáciles de entender</li>
          <li>💜 Diseño limpio con colores lilas para una experiencia agradable</li>
        </ul>
      </div>

      <p className="mt-4 fs-5 text-center fw-semibold" style={{ color: "#7c3aed" }}>
        ¡Gracias por visitar Biblioteca React! 💜  
        Aquí los libros encuentran a sus lectores.
      </p>
    </div>
  );
}
