export const metadata = {
  title: 'M_Zone – Electricista a domicilio y reparación electrónica en Pasto',
  description: 'Instalaciones, mantenimiento y reparación electrónica a domicilio en Pasto. Precios claros, garantía escrita y atención rápida. WhatsApp 317 461 0636.',
  alternates: { canonical: '/' },
}

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Page(){
  return (
    <main>
      <Nav/>
      <section className="container py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1>Servicios <span className="text-brand-accent">eléctricos</span> y reparación <span className="text-brand-accent">electrónica</span> en Pasto</h1>
          <p className="mt-5 small">Atención a domicilio en toda la ciudad (según disponibilidad). Precios claros y garantía escrita. WhatsApp 317 461 0636.</p>
          <div className="mt-6 flex gap-3">
            <a href="#servicios" className="btn btn-secondary">Ver servicios</a>
            <a href="https://wa.me/573174610636" className="btn btn-accent">Cotizar ahora</a>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="text-2xl font-bold">Paquetes populares</h3>
          <ul className="mt-4 space-y-3 text-brand-primary/80">
            <li className="flex justify-between border rounded-2xl p-3"><span>Cambio de toma o interruptor</span><strong>$35.000 – $45.000</strong></li>
            <li className="flex justify-between border rounded-2xl p-3"><span>Instalación de luminaria</span><strong>$45.000</strong></li>
            <li className="flex justify-between border rounded-2xl p-3"><span>Nuevo punto eléctrico (hasta 5 m)</span><strong>$90.000</strong></li>
            <li className="flex justify-between border rounded-2xl p-3"><span>Diagnóstico de falla (1h)</span><strong>$50.000</strong></li>
          </ul>
          <p className="text-sm mt-3 text-brand-primary/60">Materiales estándar incluidos cuando se indica. Recargos: altura, canaleta vista, horario nocturno.</p>
        </div>
      </section>

      <section id="servicios" className="bg-brand-dark py-16">
        <div className="container">
          <h2>Servicios</h2>
          <p className="small mt-2">Soluciones rápidas y seguras para tu hogar o negocio.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              ['Instalaciones y cambios','Tomas, interruptores, luminarias, ventiladores.'],
              ['Diagnóstico y reparación','Fallas de circuito, tableros, diferenciales.'],
              ['Nuevos puntos eléctricos','Canalización, cableado y pruebas bajo norma.'],
              ['Reparación electrónica selectiva','Fuentes, audio, consolas y laptops (diagnóstico abonable).'],
              ['Puesta a tierra y protección','Supresores, UPS, protecciones y aterrizaje básico.'],
              ['Iluminación eficiente / smart','LED, sensores y domótica básica.'],
            ].map(([t,d],i)=> (
              <div key={i} className="card-dark p-6">
                <h3 className="text-white">{t}</h3>
                <p className="mt-2 text-white/80">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <h2>Precios claros</h2>
        <p className="small mt-2">Diagnóstico abonable y garantía escrita.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[ 
            ['Plan Hogar Seguro','$120.000', ['Revisión tablero','Termomagnéticos y fugas','Reporte con hallazgos']],
            ['Instalación de luminaria','$45.000', ['Hasta 3 m de altura','Pruebas y limpieza','Material no incluido']],
            ['Diagnóstico electrónico','$30.000', ['Se abona a la reparación','Fotos y cotización','Entrega estimada 24–72h']],
          ].map(([title,price,items],i)=> (
            <div key={i} className="card p-6">
              <h3>{title}</h3>
              <div className="text-3xl font-extrabold mt-2">{price} <span className="text-base font-medium text-brand-primary/60">COP</span></div>
              <ul className="mt-4 space-y-2 text-brand-primary/80">
                {(items as string[]).map((it,idx)=>(<li key={idx}>• {it}</li>))}
              </ul>
              <a href="https://wa.me/573174610636" className="btn btn-accent mt-5 w-full text-center">Pedir por WhatsApp</a>
            </div>
          ))}
        </div>
      </section>


      <section className="bg-brand-dark py-16">
        <div className="container">
          <h2>Lo que dicen nuestros clientes</h2>
          <p className="small mt-2">Confianza y resultados comprobados.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[ 
              { name: 'Laura G.', text: 'Llegaron el mismo día y dejaron todo perfecto. Precio justo y muy profesionales.' },
              { name: 'Carlos M.', text: 'Me instalaron luminarias y corrigieron un problema en el tablero. 10/10.' },
              { name: 'Diana P.', text: 'Arreglaron mi parlante y me explicaron cómo cuidarlo. Súper recomendado.' },
            ].map((t,i)=> (
              <div key={i} className="card-dark p-6">
                <p className="text-white/90">“{t.text}”</p>
                <p className="mt-3 text-white/60 text-sm">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-10">
        <div className="bg-white/5 rounded-2xl p-6 text-center">
          <h3 className="text-2xl font-bold">¿Listo para una instalación segura?</h3>
          <p className="small mt-2">Escríbenos por WhatsApp y agenda en minutos.</p>
          <a href="https://wa.me/573174610636" className="btn btn-accent mt-5">WhatsApp 317 461 0636</a>
        </div>
      </section>
      <Footer/>
    </main>
  )
}
