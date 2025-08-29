export default function Laboratorio() {
  const servicios = [
    {
      id: 1,
      titulo: "Prótesis Fijas",
      descripcion: "Coronas, puentes y carillas de porcelana de alta calidad",
      imagen: "/images/fenice4.png",
      caracteristicas: ["Materiales premium", "Garantía de calidad", "Tiempo de entrega rápido"]
    },
    {
      id: 2,
      titulo: "Prótesis Removibles",
      descripcion: "Dentaduras completas y parciales personalizadas",
      imagen: "/images/fenice5.png",
      caracteristicas: ["Ajuste perfecto", "Comodidad máxima", "Durabilidad garantizada"]
    },
    {
      id: 3,
      titulo: "Ortodoncia",
      descripcion: "Aparatos ortodónticos y alineadores transparentes",
      imagen: "/images/fenice1.png",
      caracteristicas: ["Tecnología 3D", "Planificación digital", "Resultados precisos"]
    }
  ]

  return (
    <main className="min-h-screen bg-fenice-bg py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-din-ultrablack text-fenice-dark mb-6">
            LABORATORIO DENTAL
          </h1>
          <p className="text-xl text-gray-600 font-din-normal max-w-3xl mx-auto">
            Trabajamos con los mejores materiales y tecnología de vanguardia para crear prótesis de calidad superior
          </p>
        </div>

        {/* Servicios del Laboratorio */}
        <div className="mb-16">
          <h2 className="text-3xl font-din-normal text-fenice-dark mb-8 text-center">
            Nuestros Servicios
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicios.map((servicio) => (
              <div key={servicio.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gray-200">
                  <img 
                    src={servicio.imagen} 
                    alt={servicio.titulo}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-din-normal text-fenice-dark mb-3">
                    {servicio.titulo}
                  </h3>
                  <p className="text-gray-600 font-din-normal mb-4">
                    {servicio.descripcion}
                  </p>
                  <ul className="space-y-2">
                    {servicio.caracteristicas.map((caracteristica, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600 font-din-normal">
                        <svg className="w-4 h-4 text-fenice-orange mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {caracteristica}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Proceso de Trabajo */}
        <div className="mb-16">
          <h2 className="text-3xl font-din-normal text-fenice-dark mb-8 text-center">
            Nuestro Proceso de Trabajo
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-fenice-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-din-normal text-xl font-bold">1</span>
              </div>
              <h3 className="text-lg font-din-normal text-fenice-dark mb-2">Consulta</h3>
              <p className="text-gray-600 font-din-normal text-sm">
                Evaluación inicial y planificación del tratamiento
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-fenice-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-din-normal text-xl font-bold">2</span>
              </div>
              <h3 className="text-lg font-din-normal text-fenice-dark mb-2">Diseño</h3>
              <p className="text-gray-600 font-din-normal text-sm">
                Creación digital del diseño personalizado
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-fenice-dark rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-din-normal text-xl font-bold">3</span>
              </div>
              <h3 className="text-lg font-din-normal text-fenice-dark mb-2">Fabricación</h3>
              <p className="text-gray-600 font-din-normal text-sm">
                Producción con materiales de alta calidad
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-fenice-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-din-normal text-xl font-bold">4</span>
              </div>
              <h3 className="text-lg font-din-normal text-fenice-dark mb-2">Entrega</h3>
              <p className="text-gray-600 font-din-normal text-sm">
                Instalación y ajuste final
              </p>
            </div>
          </div>
        </div>

        {/* Tecnología */}
        <div className="mb-16">
          <h2 className="text-3xl font-din-normal text-fenice-dark mb-8 text-center">
            Tecnología de Vanguardia
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-din-normal text-fenice-dark mb-4">
                Diseño Digital
              </h3>
              <ul className="space-y-3 text-gray-600 font-din-normal">
                <li>• Software CAD/CAM avanzado</li>
                <li>• Escaneo 3D de precisión</li>
                <li>• Simulación virtual de resultados</li>
                <li>• Comunicación directa con el odontólogo</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-din-normal text-fenice-dark mb-4">
                Materiales Premium
              </h3>
              <ul className="space-y-3 text-gray-600 font-din-normal">
                <li>• Porcelana de alta resistencia</li>
                <li>• Zirconio de grado médico</li>
                <li>• Resinas biocompatibles</li>
                <li>• Metales nobles certificados</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-din-normal text-fenice-dark mb-6">
            ¿Necesitas servicios de laboratorio?
          </h2>
          <p className="text-gray-600 font-din-normal mb-8 max-w-2xl mx-auto">
            Contáctanos para consultar precios, disponibilidad y programar tu cita
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/1234567890?text=Hola,%20quiero%20información%20sobre%20servicios%20de%20laboratorio%20dental"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-fenice-orange text-white px-8 py-4 text-lg font-din-normal hover:bg-[#b87a35] transition-colors rounded-lg"
            >
              Consultar por WhatsApp
            </a>
            <a
              href="/informacion"
              className="inline-block bg-fenice-dark text-white px-8 py-4 text-lg font-din-normal hover:bg-[#2a2b32] transition-colors rounded-lg"
            >
              Ver Información de Contacto
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

