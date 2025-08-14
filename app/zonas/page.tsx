export const metadata = {
  title: 'Zonas que atendemos en Pasto | M_Zone',
  description: 'Atendemos a domicilio en toda la ciudad de Pasto: La Carolina, Villa Recreo, San Diego, Morasurco, Palermos, Av. Los Estudiantes, Santa Mónica, Centro, Avenida Colombia y conjuntos de apartamentos.',
  alternates: { canonical: '/zonas' },
};

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const zonas = [
  { title: 'La Carolina', desc: 'Instalaciones y mantenimiento eléctricos a domicilio. Respuesta rápida y garantía.'},
  { title: 'Villa Recreo', desc: 'Cambios de tomas, interruptores y luminarias. Nuevos puntos bajo norma.'},
  { title: 'San Diego', desc: 'Diagnóstico de fallas, tableros, diferenciales y protección.'},
  { title: 'Morasurco', desc: 'Iluminación eficiente, sensores y domótica básica.'},
  { title: 'Palermos', desc: 'Reparaciones eléctricas y reparación electrónica selectiva.'},
  { title: 'Av. Los Estudiantes', desc: 'Atención a estudiantes y viviendas cercanas. Tarifas claras.'},
  { title: 'Santa Mónica', desc: 'Instalaciones rápidas y seguras en hogares y locales.'},
  { title: 'Centro', desc: 'Servicios para comercios y oficinas. Agenda por WhatsApp.'},
  { title: 'Avenida Colombia', desc: 'Cableado, canalización y puntos nuevos con pruebas.'},
  { title: 'Conjuntos de apartamentos', desc: 'Atención coordinada con administración. Descuentos por volumen.'},
]

export default function Zonas(){
  return (
    <main>
      <Nav/>
      <section className="container py-16">
        <h1>Zonas que atendemos en Pasto</h1>
        <p className="small mt-2">
          Atendemos a domicilio en toda la ciudad según disponibilidad. Contáctanos por WhatsApp para confirmar agenda en tu barrio.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {zonas.map((z, i)=> (
            <div key={i} className="card-dark p-6">
              <h3 className="text-white">{z.title}</h3>
              <p className="mt-2 text-white/80">{z.desc}</p>
              <a href={`https://wa.me/573174610636?text=Hola%20M_Zone,%20necesito%20servicio%20en%20${encodeURIComponent(z.title)}`} className="btn btn-accent mt-4 inline-block">
                Cotizar en {z.title}
              </a>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="https://wa.me/573174610636" className="btn btn-accent">WhatsApp 317 461 0636</a>
        </div>
      </section>
      <Footer/>
    </main>
  )
}
