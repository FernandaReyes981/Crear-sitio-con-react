export default function Biblioteca() {
const libros = [
{ titulo: "After – Anna Todd", desc: "Una historia de amor intensa entre Tessa y Hardin, tan popular que llegó al cine." },
{ titulo: "Boulevard – Flor M. Salvador", desc: "Hasley y Luke encuentran refugio emocional el uno en el otro. Triste y reflexiva." },
{ titulo: "Culpables (Culpa Mía) – Mercedes Ron", desc: "Relación prohibida entre Noah y Nick, llena de drama y romance. Adaptación en Prime Video." },
{ titulo: "Heist – Los chicos no mienten – Ariana Godoy", desc: "Thriller escolar con amenazas, misterio y secretos oscuros." },
{ titulo: "A través de mi ventana – Ariana Godoy", desc: "Raquel y Ares, romance dramático con película en Netflix." },
{ titulo: "Perfectos Mentirosos – Alex Mirez", desc: "Secretos, mentiras y juegos psicológicos entre chicos ricos y populares." },
{ titulo: "Dark – Moonlight (Ximena Renzo)", desc: "Romance oscuro con celos, tensión y situaciones intensas." },
{ titulo: "Bad Boy’s Girl – Jess Girl93", desc: "Comedia romántica juvenil sobre Tessa y el chico malo Cole." },
{ titulo: "Silence – Flor M. Salvador", desc: "Historia romántica y dramática donde dos chicos con vidas rotas encuentran consuelo mutuo. Considerada la 'hermana' emocional de Boulevard." },
{ titulo: "Marfil (Enfrentados) – Mercedes Ron", desc: "Tensión, secretos y romance entre una chica inteligente y un chico rico y problemático. Lleno de giros inesperados." },
{ titulo: "Mi imposible amor – @AnnieF", desc: "Romance prohibido entre una chica normal y un profesor joven. Muy sentimental y lleno de drama emocional." },
{ titulo: "Los Herederos – Alex Mirez", desc: "Continuación del universo de Perfectos Mentirosos. Más secretos, misterio y personajes oscuros del colegio Élite Way." },
{ titulo: "La chica del sombrero rojo – Ariana Godoy", desc: "Misterio y romance sobre una chica con secretos y un chico decidido a descubrir la verdad." },
{ titulo: "Mi vecino es un vampiro – Natalia Pino", desc: "Historia paranormal divertida donde una chica descubre que su atractivo vecino es un vampiro." },
{ titulo: "Me quiere a mí – @Valentina12", desc: "Triángulo amoroso juvenil lleno de drama, celos y emociones fuertes. Muy popular entre lectoras jóvenes." },
{ titulo: "Geek Charming – @BlueAngel", desc: "Comedia romántica adolescente entre una chica nerd y un chico popular obligados a convivir." },
{ titulo: "El chico del cartel – @RosseM", desc: "Romance intenso donde una chica común se enamora del heredero de un cartel. Mucha tensión y peligro." },
{ titulo: "Almendra – @DestinyLove", desc: "Historia tierna sobre una chica con ansiedad y un chico que la ayuda a comprender sus emociones. Muy emocional y profunda." }
];
  return (
    <div>
      <h2 className="text-2xl fw-bold mb-4" style={{ color: "#7a3db8" }}>Biblioteca</h2>
      <ul className="list-unstyled d-flex flex-column gap-4">
        {libros.map((l) => (
          <li key={l.titulo} className="p-4 shadow rounded-4 border" style={{ backgroundColor: "#f7e9ff", borderColor: "#e1c7ff" }}>
            <h3 className="fw-bold" style={{ color: "#6b31a8" }}>{l.titulo}</h3>
            <p>{l.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}


