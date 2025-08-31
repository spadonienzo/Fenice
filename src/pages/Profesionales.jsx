import { useEffect, useState } from "react";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function Profesionales() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById("profesionales");
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const profesionales = {
    "Od. Matias Chaud":
      "Matías es especialista con más de 10 años de experiencia en diagnóstico y tratamiento. Reconocido por su dedicación y compromiso con sus pacientes.",
    "Od. Lourdes Acosta":
      "Profesional enfocada en odontología estética y preventiva, brindando atención personalizada y de calidad.",
    "Od. Aldana Vaca Cianferoni":
      "Odontóloga con experiencia en ortodoncia y tratamientos correctivos.",
    "Dr. Gregorio Olmedo":
      "Especialista en cirugía bucal y maxilofacial, con trayectoria académica y clínica.",
    "Dra. Eugenia Ruiz Salgado":
      "Odontóloga general con experiencia en rehabilitación oral.",
    "Lic. Raquel Carranza":
      "Licenciada en el área de imágenes odontológicas con formación avanzada en radiología.",
    "Lic. Jimena Silva":
      "Especialista en técnicas digitales para diagnóstico odontológico.",
    "Lic. Paola Herrera":
      "Profesional en radiología dental y diagnóstico avanzado.",
    "Lic. Teresa Coronel":
      "Licenciada en imágenes, con amplia experiencia en equipos Cone Beam.",
    "Ter. Guillermo Basualdo":
      "Técnico especializado en radiología dental y tomografía.",
    "Consultorios disponibles":
      "Contamos con consultorios modernos, equipados con la última tecnología para brindar confort y eficacia.",
    Instalaciones:
      "Nuestras instalaciones están diseñadas para ofrecer la mejor experiencia a pacientes y profesionales.",
  };

  const [seleccionado, setSeleccionado] = useState("Od. Matias Chaud");

  return (
    <section
      id="profesionales"
      className="min-h-screen bg-gray-800 text-white flex items-start justify-center px-6 py-16"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Columna izquierda: lista de profesionales */}
        <div className="space-y-4 text-sm md:text-base">
          {Object.keys(profesionales).map((nombre) => (
            <button
              key={nombre}
              onClick={() => setSeleccionado(nombre)}
              className={`block text-left transition-colors ${
                seleccionado === nombre
                  ? "text-fenice-orange font-semibold"
                  : "text-white hover:text-fenice-orange"
              }`}
            >
              {nombre}
            </button>
          ))}
        </div>

        {/* Columna central: card con imagen, texto dinámico e íconos */}
        <div className="bg-[#5c6b75] rounded-lg p-6 shadow-lg flex flex-col justify-between">
          <div>
            <img
              src="public\images\od_example.jpg" // cambia por la imagen real
              alt={seleccionado}
              className="rounded-md mx-auto mb-6"
            />
            <h3 className="text-lg font-bold mb-4">{seleccionado}</h3>
            <p className="text-sm text-gray-100 leading-relaxed">
              {profesionales[seleccionado]}
            </p>
          </div>

          {/* Íconos sociales */}
          <div className="flex justify-center space-x-6 mt-6 text-xl text-white">
            <a href="#" className="hover:text-fenice-orange">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-fenice-orange">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-fenice-orange">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Columna derecha: descripción general */}
        <div className="flex flex-col justify-start text-right">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            PROFESIONALES <br /> Y CONSULTORIOS
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-200">
            Contamos con un equipo interdisciplinario de odontólogos,
            licenciados y técnicos especializados en diagnóstico por imágenes.
            Selecciona un profesional de la lista para conocer más sobre su
            formación y experiencia.
          </p>
        </div>
      </div>
    </section>
  );
}
