export default function Nav(){
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-brand-primary/80 border-b border-white/10">
      <div className="container py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="M_Zone" className="w-10 h-10"/>
          <span className="text-xl font-semibold">M_Zone</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#servicios" className="hover:text-brand-accent transition">Servicios</a>
          <a href="/zonas" className="hover:text-brand-accent transition">Zonas</a>
          <a href="/tips" className="hover:text-brand-accent transition">Tips</a>
          <a href="/contacto" className="hover:text-brand-accent transition">Contacto</a>
        </nav>
        <a href="https://wa.me/573174610636?text=Hola%20M_Zone,%20quisiera%20cotizar%20un%20servicio" className="hidden md:inline-flex btn btn-accent">
          WhatsApp
        </a>
      </div>
    </header>
  )
}
