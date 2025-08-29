import { Link } from 'react-router-dom'
import { Search, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="bg-white shadow-sm relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img 
                src="/images/fenice-logo.png" 
                alt="FENICE - Diagnóstico por Imágenes" 
                className="h-[140px] w-auto" 
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="bg-fenice-dark text-white px-4 py-2 text-sm font-din-normal hover:bg-[#2a2b32] transition-colors"
            >
              INICIO
            </Link>
            <Link
              to="/diagnostico"
              className="text-fenice-dark font-din-normal text-sm hover:text-fenice-orange transition-colors"
            >
              DIAGNÓSTICO
              <br />
              POR IMÁGENES
            </Link>
            <Link
              to="/profesionales"
              className="text-fenice-blue font-finland text-sm hover:text-fenice-orange transition-colors"
            >
              PROFESIONALES
              <br />Y CONSULTORIOS
            </Link>
            <Link
              to="/informacion"
              className="text-fenice-dark font-din-normal text-sm hover:text-fenice-orange transition-colors"
            >
              INFORMACIÓN
              <br />Y CONTACTO
            </Link>
            <Link
              to="/laboratorio"
              className="text-fenice-dark font-din-normal text-sm hover:text-fenice-orange transition-colors"
            >
              LABORATORIO
              <br />
              DENTAL
            </Link>
          </nav>

          {/* Search Icon */}
          <div className="flex items-center space-x-4">
            <Search className="h-6 w-6 text-fenice-dark cursor-pointer hover:text-fenice-orange transition-colors" />
            
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-fenice-dark hover:text-fenice-orange transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

                    {/* Mobile Navigation */}
            {isMenuOpen && (
              <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t">
                <nav className="px-4 py-6 space-y-4">
                  <Link
                    to="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="block bg-fenice-dark text-white px-4 py-2 text-sm font-din-normal hover:bg-[#2a2b32] transition-colors"
                  >
                    INICIO
                  </Link>
                  <Link
                    to="/diagnostico"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-fenice-dark font-din-normal text-sm hover:text-fenice-orange transition-colors py-2"
                  >
                    DIAGNÓSTICO POR IMÁGENES
                  </Link>
                  <Link
                    to="/profesionales"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-fenice-blue font-finland text-sm hover:text-fenice-orange transition-colors py-2"
                  >
                    PROFESIONALES Y CONSULTORIOS
                  </Link>
                  <Link
                    to="/informacion"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-fenice-dark font-din-normal text-sm hover:text-fenice-orange transition-colors py-2"
                  >
                    INFORMACIÓN Y CONTACTO
                  </Link>
                  <Link
                    to="/laboratorio"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-fenice-dark font-din-normal text-sm hover:text-fenice-orange transition-colors py-2"
                  >
                    LABORATORIO DENTAL
                  </Link>
                </nav>
              </div>
            )}
      </div>
    </header>
  )
}
