import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'M_Zone – Servicios eléctricos y reparación electrónica en Pasto',
  description: 'Instalaciones, mantenimiento y reparación electrónica en Pasto. Atención rápida, precios claros y garantía escrita. WhatsApp 317 461 0636.',
  openGraph: {
    title: 'M_Zone – Servicios eléctricos y electrónicos',
    description: 'Atención a domicilio en Pasto. Solicita tu cotización por WhatsApp.',
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}
      {/* Google Analytics GA4 */}
      {process.env.NEXT_PUBLIC_GA_ID && (
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}></script>
      )}
      {process.env.NEXT_PUBLIC_GA_ID && (
        <script dangerouslySetInnerHTML={{__html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);} gtag('js', new Date());
          gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', { anonymize_ip: true });
        `}} />
      )}

          {/* reCAPTCHA v3 */}
      {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
        <script
          async
          src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
        ></script>
      )}

          {/* WhatsApp click tracking */}
      {process.env.NEXT_PUBLIC_GA_ID && (
        <script dangerouslySetInnerHTML={{__html: `
          window.addEventListener('click', function(e){
            var el = e.target;
            while (el && el.tagName) {
              if (el.tagName === 'A' && el.href && el.href.indexOf('wa.me') !== -1) {
                if (window.gtag) window.gtag('event', 'whatsapp_click', { event_category: 'engagement', value: 1 });
                break;
              }
              el = el.parentElement;
            }
          }, true);
        `}} />
      )}

    </body>
    </html>
  )
}
