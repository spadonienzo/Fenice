import { useEffect, useState } from "react"

export default function Laboratorio() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    const section = document.getElementById("dental-lab-section")
    if (section) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  const services = [
    "Coronas y Puentes de Precisión",
    "Implantes Personalizados",
    "Aparatos Ortodónticos",
    "Prótesis Completas y Parciales",
    "Restauraciones Estéticas",
    "Tecnología CAD/CAM",
  ]

  return (
    <section
      id="dental-lab-section"
      className="min-h-screen w-full bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 relative overflow-hidden flex items-center justify-end"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      </div>

      <div
        className={`relative z-10 max-w-2xl px-8 md:px-16 lg:px-24 py-16 md:py-20 lg:py-24 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
      >
        <div className="text-right">
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8 mt-8 leading-tight">
            LABORATORIO
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">DENTAL</span>
          </h2>

          <div className="space-y-6 mb-16">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              ¿Necesitas un trabajo de precisión y calidad excepcional para tu laboratorio? Ahora {""}
              <span className="text-white font-semibold">FENICE LAB</span> es una realidad.
            </p>

            <p className="text-base md:text-lg text-gray-400 leading-relaxed">
              Combinamos tecnología de vanguardia con la experiencia artesanal para crear restauraciones dentales que
              superan las expectativas más exigentes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 transition-all duration-500 hover:bg-white/10 hover:border-white/20 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <span className="text-white text-sm md:text-base font-medium">{service}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-end mb-8">
            <button className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-500 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Solicitar Cotización
            </button>
            <button className="border border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
              Ver Portafolio
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}

