import Carousel from "../components/Carousel"
import Laboratorio from "./Laboratorio"
import Informacion from "./Informacion"

export default function Home() {
  return (
    <main className="w-full">
      <section id="inicio">
        <Carousel />
      </section>

      <section id="laboratorio">
        <Laboratorio />
      </section>

      <section id="informacion">
        <Informacion />
      </section>
    </main>
  )
}


