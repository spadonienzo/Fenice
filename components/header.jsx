import { Search } from "lucide-react"

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <img src="/images/fenice-logo.png" alt="FENICE - Diagnóstico por Imágenes" className="h-[140px] w-auto" />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#inicio"
              className="bg-[#3D3E47] text-white px-4 py-2 text-sm font-din-normal hover:bg-[#2a2b32] transition-colors"
            >
              INICIO
            </a>
            <a
              href="#diagnostico"
              className="text-[#3D3E47] font-din-normal text-sm hover:text-[#D38D41] transition-colors"
            >
              DIAGNÓSTICO
              <br />
              POR IMÁGENES
            </a>
            <a
              href="#profesionales"
              className="text-[#A1BACE] font-finland text-sm hover:text-[#D38D41] transition-colors"
            >
              PROFESIONALES
              <br />Y CONSULTORIOS
            </a>
            <a
              href="#informacion"
              className="text-[#3D3E47] font-din-normal text-sm hover:text-[#D38D41] transition-colors"
            >
              INFORMACIÓN
              <br />Y CONTACTO
            </a>
            <a
              href="#laboratorio"
              className="text-[#3D3E47] font-din-normal text-sm hover:text-[#D38D41] transition-colors"
            >
              LABORATORIO
              <br />
              DENTAL
            </a>
          </nav>

          {/* Search Icon */}
          <div className="flex items-center">
            <Search className="h-6 w-6 text-[#3D3E47] cursor-pointer hover:text-[#D38D41] transition-colors" />
          </div>
        </div>
      </div>
    </header>
  )
}
