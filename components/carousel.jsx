"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    id: 4,
    image: "/images/fenice4.png",
    title: "MÁXIMA PRECISIÓN EN DIAGNÓSTICO POR IMÁGENES PARA ODONTOLOGÍA",
    subtitle: "",
    cta: null,
  },
  {
    id: 3,
    image: "/images/fenice3.png",
    title: "ESCANEO DE LA CAVIDAD BUCAL",
    subtitle: "Solicita tu turno haciendo",
    cta: {
      text: "click aquí",
      url: "https://wa.me/1234567890?text=Hola,%20quiero%20solicitar%20un%20turno%20para%20escaneo%20bucal",
    },
  },
  {
    id: 5,
    image: "/images/fenice5.png",
    title: "¿SOS ODONTÓLOGO? DERIVA CON TRANQUILIDAD",
    subtitle: "",
    cta: {
      text: "Hace click aquí para más información",
      url: "https://wa.me/1234567890?text=Hola,%20soy%20odontólogo%20y%20quiero%20información%20sobre%20derivaciones",
      isBlack: true,
    },
  },
  {
    id: 1,
    image: "/images/fenice1.png",
    title: "CONOCE A NUESTRO EQUIPO DE PROFESIONALES",
    subtitle: "",
    cta: {
      text: "Consulta disponibilidad de consultorios aquí",
      url: "https://wa.me/1234567890?text=Hola,%20quiero%20consultar%20disponibilidad%20de%20consultorios",
      isGray: true,
    },
  },
  {
    id: 2,
    image: "/images/fenice2.png",
    title: "LABORATORIO DENTAL",
    subtitle: "",
    cta: null,
  },
]

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full h-[600px] overflow-hidden bg-[#EFEFF0]">
      {/* Slides Container */}
      <div
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
            <img
              src={slide.image || "/placeholder.svg"}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                console.log("[v0] Error loading image:", slide.image)
                e.currentTarget.src = "/dental-equipment.png"
              }}
              onLoad={() => console.log("[v0] Image loaded successfully:", slide.image)}
            />

            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/30"></div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-center justify-end pr-8 md:pr-16">
              <div className="text-right max-w-2xl">
                <h1 className="text-white font-din-ultrablack text-3xl md:text-5xl leading-tight mb-4 text-balance">
                  {slide.title}
                </h1>

                {slide.subtitle && (
                  <p className="text-gray-300 font-finland text-base md:text-lg mb-6">{slide.subtitle}</p>
                )}

                {slide.cta && (
                  <div className="mt-6">
                    <a
                      href={slide.cta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-din-normal px-6 py-3 text-base bg-gray-500 text-white hover:bg-gray-600 transition-colors duration-300 cursor-pointer rounded"
                    >
                      {slide.cta.text}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-[#3D3E47] hover:bg-[#2a2b32] text-white p-3 rounded-full transition-all duration-300 shadow-xl border-2 border-white/30"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="h-8 w-8" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-[#3D3E47] hover:bg-[#2a2b32] text-white p-3 rounded-full transition-all duration-300 shadow-xl border-2 border-white/30"
        aria-label="Siguiente slide"
      >
        <ChevronRight className="h-8 w-8" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 border-2 ${
              index === currentSlide
                ? "bg-white border-white shadow-xl"
                : "bg-transparent border-white/60 hover:border-white hover:bg-white/20"
            }`}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
