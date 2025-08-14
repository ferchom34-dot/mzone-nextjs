export const metadata = {
  title: 'Servicios eléctricos y electrónicos en Pasto | M_Zone',
  description: 'Tomas, interruptores, luminarias, nuevos puntos eléctricos, diagnóstico y reparación; además reparación electrónica selectiva. Atención a domicilio en Pasto.',
  alternates: { canonical: '/servicios' },
}

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Servicios(){
  const servicios: [string,string][] = [
    ['Instalaciones y cambios','Tomas, interruptores, luminarias, ventiladores.'],
    ['Diagnóstico y reparación','Fallas de circuito, tableros, diferenciales.'],
    ['Nuevos puntos eléctricos','Canalización, cableado y pruebas bajo norma.'],
    ['Reparación electrónica selectiva','Fuentes, audio, consolas y laptops (diagnóstico abonable).'],
    ['Puesta a tierra y protección','Supresores, UPS, protecciones y aterrizaje básico.'],
    ['Iluminación eficiente / smart','LED, sensores y domótica básica.'],
  ]
  return (
    <main>
      <Nav/>
      <section className="container py-16">
        <h1>Servicios</h1>
        <p className="small mt-2">Atendemos a domicilio en toda la ciudad de Pasto (según disponibilidad).</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {servicios.map(([t,d],i)=> (
            <div key={i} className="card-dark p-6">
              <h3 className="text-white">{t}</h3>
              <p className="mt-2 text-white/80">{d}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="https://wa.me/573174610636" className="btn btn-accent">Cotizar por WhatsApp</a>
        </div>
      </section>
      <Footer/>
    </main>
  )
}
