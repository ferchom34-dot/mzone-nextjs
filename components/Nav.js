import Link from "next/link";

export default function Nav(){
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-brand-primary/80 border-b border-white/10">
      <div className="container py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="M_Zone" className="w-10 h-10"/>
          <span className="text-xl font-semibold">M_Zone</span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/servicios" className="hover:text-brand-accent transition">Servicios</Link>
          <Link href="/tips" className="hover:text-brand-accent transition">Tips</Link>
          <Link href="/zonas" className="hover:text-brand-accent transition">Zonas</Link>
          <Link href="/contacto" className="hover:text-brand-accent transition">Contacto</Link>
        </nav>

        {/* Enlace externo: dejamos <a> normal */}
        <a href="https://wa.me/573174610636" className="hidden md:inline-flex btn btn-accent">
          WhatsApp
        </a>
      </div>
    </header>
  );
}