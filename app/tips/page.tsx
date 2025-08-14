import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Tips de mantenimiento eléctrico y electrónico | M_Zone Pasto",
  description:
    "Consejos prácticos para cuidar tus instalaciones eléctricas y equipos electrónicos.",
  alternates: { canonical: "/tips" },
};

export default function Tips() {
  return (
    <main>
      <Nav />
      <section className="container py-16">
        <h1>Tips básicos de mantenimiento</h1>
        <p className="small mt-2">
          Consejos para alargar la vida de tus instalaciones y equipos.
        </p>

        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li>
            <a className="underline hover:text-brand-accent" href="/tips/evitar-sobrecarga-regletas">
              Cómo evitar sobrecarga en regletas
            </a>
          </li>
          <li>
            <a className="underline hover:text-brand-accent" href="/tips/mantenimiento-laptop-limpieza">
              Mantenimiento básico de laptop
            </a>
          </li>
          <li>
            <a className="underline hover:text-brand-accent" href="/tips/proteccion-picos-ups">
              Protección contra picos y uso de UPS
            </a>
          </li>
        </ul>

        <div className="mt-10">
          <h3 className="text-2xl font-semibold text-white">Artículos recomendados</h3>
          <ul className="list-disc pl-6 mt-3 text-white/80 space-y-1">
            <li>
              <a className="underline hover:text-brand-accent" href="/tips/evitar-sobrecarga-regletas">
                Cómo evitar sobrecarga en regletas
              </a>
            </li>
            <li>
              <a className="underline hover:text-brand-accent" href="/tips/mantenimiento-laptop-limpieza">
                Mantenimiento básico de laptop
              </a>
            </li>
          </ul>
        </div>
      </section>
      <Footer />
    </main>
  );
}