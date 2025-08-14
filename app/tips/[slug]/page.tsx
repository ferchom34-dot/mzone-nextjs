import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

type Tip = { slug: string; title: string; description: string; content: string[] }

const posts: Tip[] = [
  {
    slug: 'evitar-sobrecarga-regletas',
    title: 'Cómo evitar sobrecarga en regletas y extensiones',
    description: 'Aprende a usar regletas de forma segura para proteger tus equipos y evitar sobrecalentamientos.',
    content: [
      'Usa regletas con supresión de picos y certificación. Evita conectar microondas, hornos o calentadores.',
      'Revisa que el total de consumo no supere la potencia recomendada por el fabricante.',
      'Si notas calentamiento o chispas, desconecta y reemplaza la regleta.',
      'Para equipos sensibles (TV, consola, computador), considera un UPS o regulador.'
    ]
  },
  {
    slug: 'mantenimiento-laptop-limpieza',
    title: 'Mantenimiento básico de laptop: limpieza y temperatura',
    description: 'Reduce el calor y alarga la vida de tu laptop con una limpieza anual sencilla.',
    content: [
      'Haz limpieza interna y cambia pasta térmica cada 12–18 meses si usas el equipo a diario.',
      'Evita apoyar la laptop en superficies blandas que tapan las ventilaciones.',
      'Usa bases con ventiladores si trabajas por largas horas o juegas.',
      'Si escuchas el ventilador a tope o se apaga, agenda mantenimiento preventivo.'
    ]
  }
]

export async function generateStaticParams(){
  return posts.map(p => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = posts.find(p => p.slug === params.slug)
  return {
    title: post ? `${post.title} | Tips M_Zone` : 'Tips | M_Zone',
    description: post?.description,
    alternates: { canonical: `/tips/${params.slug}` }
  }
}

export default function TipPage({ params }: { params: { slug: string } }){
  const post = posts.find(p => p.slug === params.slug)
  if(!post){
    return <main><Nav/><section className="container py-16"><h1>Tip no encontrado</h1></section><Footer/></main>
  }
  return (
    <main>
      <Nav/>
      <section className="container py-16 max-w-3xl">
        <h1>{post.title}</h1>
        <p className="small mt-2">{post.description}</p>
        <div className="card-dark p-6 mt-6 space-y-3">
          {post.content.map((p, i)=> (<p key={i} className="text-white/80">• {p}</p>))}
        </div>
        <div className="text-center mt-8">
          <a href="https://wa.me/573174610636" className="btn btn-accent">¿Necesitas ayuda? Escríbenos</a>
        </div>
      </section>
      <Footer/>
    </main>
  )
}
