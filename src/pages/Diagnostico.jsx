import { useEffect, useState } from "react";

export default function Diagnostico() {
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

    const section = document.getElementById("diagnostico");
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const estudios = {
    "RX PANORÁMICA":
      "La RX panorámica es un estudio que muestra toda la boca en una sola imagen, útil para una visión general, aunque hoy suele reemplazarse por la tomografía.",
    "RX CARPALES":
      "La RX carpales se utiliza para evaluar la edad ósea en pacientes en crecimiento, muy usada en ortodoncia.",
    SERIADAS:
      "Las radiografías seriadas permiten un seguimiento detallado de piezas dentales específicas a lo largo del tiempo.",
    "TELERRADIOGRAFÍA DE PERFIL":
      "La telerradiografía de perfil es clave en ortodoncia, ya que muestra la relación entre los dientes, maxilares y cráneo.",
    "TOMOGRAFÍAS CONE BEAM":
      "El Cone Beam ofrece imágenes 3D de alta precisión, ideal para implantes, cirugías y diagnóstico avanzado.",
    "TOMOGRAFÍAS DE ATM":
      "La tomografía de ATM evalúa la articulación temporomandibular para diagnosticar trastornos funcionales y estructurales.",
    CEFALOMETRÍAS:
      "La cefalometría permite medir proporciones craneofaciales y planificar tratamientos ortodóncicos con precisión.",
    "ESCANEO INTRAORAL":
      "El escaneo intraoral digitaliza la cavidad oral, evitando moldes tradicionales y ofreciendo modelos 3D exactos.",
  };

  const [seleccionado, setSeleccionado] = useState("RX PANORÁMICA");

  return (
    <section
      id="diagnostico"
      className="min-h-screen bg-[#3a3b45] text-white flex items-center justify-center px-6 py-16"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Columna izquierda: lista */}
        <div className="space-y-4 text-sm md:text-base">
          {Object.keys(estudios).map((estudio) => (
            <button
              key={estudio}
              onClick={() => setSeleccionado(estudio)}
              className={`block text-left transition-colors ${
                seleccionado === estudio
                  ? "text-fenice-orange font-semibold"
                  : "text-white hover:text-fenice-orange"
              }`}
            >
              {estudio}
            </button>
          ))}
        </div>

        {/* Columna central: card con imagen y texto dinámico */}
        <div className="bg-[#5c6b75] rounded-lg p-6 shadow-lg flex flex-col">
          <img
            src="public\images\mandibula_example.jpg" // cambia la ruta según tu imagen
            alt={seleccionado}
            className="rounded-md mx-auto mb-6"
          />
          <h3 className="text-lg font-bold mb-4">{seleccionado}</h3>
          <p className="text-sm text-gray-100 leading-relaxed">
            {estudios[seleccionado]}
          </p>
        </div>

        {/* Columna derecha: descripción general */}
        <div className="flex flex-col justify-start text-right">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            DIAGNÓSTICO <br /> POR IMÁGENES
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-200">
            El diagnóstico por imágenes es fundamental en la odontología
            moderna, permitiendo evaluar estructuras dentales, óseas y
            articulares con precisión. Selecciona un estudio de la lista para
            ver más información en la tarjeta central.
          </p>
        </div>
      </div>
    </section>
  );
}
