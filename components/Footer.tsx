export default function Footer(){
  return (
    <footer className="bg-brand-dark py-10 mt-16">
      <div className="container grid md:grid-cols-3 gap-8 text-white/80">
        <div>
          <h4 className="font-bold text-white">M_Zone</h4>
          <p className="mt-2">Servicios eléctricos y reparación electrónica a domicilio en Pasto.</p>
        </div>
        <div>
          <h4 className="font-bold text-white">Contacto</h4>
          <ul className="mt-2 space-y-1">
            <li>WhatsApp: 317 461 0636</li>
            <li>Email: mesias.fo07@gmail.com</li>
            <li>Ciudad: Pasto, Colombia (toda la ciudad según disponibilidad)</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white">Horario</h4>
          <ul className="mt-2 space-y-1">
            <li>Lun–Vie: 8:00–18:00</li>
            <li>Sáb: 9:00–14:00</li>
            <li>Urgencias: 24/7 (recargo)</li>
          </ul>
        </div>
      </div>
      <div className="container mt-8 text-center text-xs text-white/50">
        © {new Date().getFullYear()} M_Zone. Todos los derechos reservados.
      </div>
    </footer>
  )
}
