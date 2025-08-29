import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

export default function Informacion() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí se enviaría el formulario
    console.log('Formulario enviado:', formData)
    alert('Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.')
    setFormData({ nombre: '', email: '', telefono: '', mensaje: '' })
  }

  return (
    <main className="min-h-screen bg-fenice-bg py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-din-ultrablack text-fenice-dark mb-6">
            INFORMACIÓN Y CONTACTO
          </h1>
          <p className="text-xl text-gray-600 font-din-normal max-w-3xl mx-auto">
            Estamos aquí para ayudarte. Contáctanos para más información
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Información de Contacto */}
          <div>
            <h2 className="text-3xl font-din-normal text-fenice-dark mb-8">
              Información de Contacto
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-fenice-orange rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-din-normal text-fenice-dark mb-2">Teléfono</h3>
                  <p className="text-gray-600 font-din-normal">+54 11 1234-5678</p>
                  <p className="text-gray-600 font-din-normal">+54 11 9876-5432</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-fenice-blue rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-din-normal text-fenice-dark mb-2">Email</h3>
                  <p className="text-gray-600 font-din-normal">info@feniceinstituto.com.ar</p>
                  <p className="text-gray-600 font-din-normal">turnos@feniceinstituto.com.ar</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-fenice-dark rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-din-normal text-fenice-dark mb-2">Dirección</h3>
                  <p className="text-gray-600 font-din-normal">Av. Corrientes 1234</p>
                  <p className="text-gray-600 font-din-normal">Ciudad Autónoma de Buenos Aires</p>
                  <p className="text-gray-600 font-din-normal">Argentina</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-fenice-orange rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-din-normal text-fenice-dark mb-2">Horarios</h3>
                  <p className="text-gray-600 font-din-normal">Lunes a Viernes: 8:00 - 20:00</p>
                  <p className="text-gray-600 font-din-normal">Sábados: 8:00 - 14:00</p>
                  <p className="text-gray-600 font-din-normal">Domingos: Cerrado</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-8 p-6 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-4">
                <MessageCircle className="w-8 h-8 text-green-600" />
                <div>
                  <h3 className="text-lg font-din-normal text-green-800 mb-2">
                    ¿Prefieres WhatsApp?
                  </h3>
                  <p className="text-green-700 font-din-normal mb-4">
                    Escríbenos directamente para una respuesta más rápida
                  </p>
                  <a
                    href="https://wa.me/1234567890?text=Hola,%20quiero%20más%20información"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-din-normal hover:bg-green-700 transition-colors"
                  >
                    Escribir por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario de Contacto */}
          <div>
            <h2 className="text-3xl font-din-normal text-fenice-dark mb-8">
              Envíanos un Mensaje
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nombre" className="block text-sm font-din-normal text-fenice-dark mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fenice-orange focus:border-transparent font-din-normal"
                  placeholder="Tu nombre completo"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-din-normal text-fenice-dark mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fenice-orange focus:border-transparent font-din-normal"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="telefono" className="block text-sm font-din-normal text-fenice-dark mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fenice-orange focus:border-transparent font-din-normal"
                  placeholder="+54 11 1234-5678"
                />
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-din-normal text-fenice-dark mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fenice-orange focus:border-transparent font-din-normal resize-none"
                  placeholder="Cuéntanos en qué podemos ayudarte..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-fenice-orange text-white py-4 text-lg font-din-normal hover:bg-[#b87a35] transition-colors rounded-lg"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}

