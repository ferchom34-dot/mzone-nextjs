export const metadata = {
  title: 'Contacto | Electricista a domicilio en Pasto – M_Zone',
  description: 'Escríbenos por WhatsApp o formulario. Atendemos a domicilio en toda la ciudad de Pasto según disponibilidad.',
  alternates: { canonical: '/contacto' },
}

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'

export default function Contacto(){
  return (
    <main>
      <Nav/>
      <section className="container py-16 max-w-3xl">
        <h1>Contacto</h1>
        <p className="small mt-2">Atendemos a domicilio en toda la ciudad de Pasto (según disponibilidad).</p>
        <div className="card p-6 mt-6">
          <h3 className="text-2xl font-bold">Escríbenos</h3>
          <p className="text-brand-primary/70 mt-1">Completa el formulario y te contactaremos. También puedes escribirnos por WhatsApp.</p>
          <div className="mt-4">
            <ContactForm/>
          </div>
          <a href="https://wa.me/573174610636" className="btn btn-accent mt-5 inline-block">WhatsApp 317 461 0636</a>
        </div>

        <div className="card-dark p-6 mt-6">
          <h3 className="text-white">Datos de contacto</h3>
          <ul className="mt-2 text-white/80 space-y-2">
            <li><strong>WhatsApp:</strong> 317 461 0636</li>
            <li><strong>Email:</strong> mesias.fo07@gmail.com</li>
            <li><strong>Ciudad:</strong> Pasto, Colombia</li>
          </ul>
        </div>
      </section>
      <Footer/>
    </main>
  )
}
