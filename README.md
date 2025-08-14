# M_Zone – Sitio web (Next.js + Tailwind)

## Desarrollo rápido
1. Instala Node.js 18+.
2. En la carpeta del proyecto:
   ```bash
   npm install
   npm run dev
   ```
3. Abre http://localhost:3000

## Deploy sugerido (Vercel)
- Crear cuenta en vercel.com
- "Import Project" y subir este repo/carpeta.
- Conectar dominio cuando lo tengas.

## Editar contenido
- **Portada**: `app/page.tsx`
- **Servicios**: `app/servicios/page.tsx`
- **Tips**: `app/tips/page.tsx`
- **Contacto**: `app/contacto/page.tsx`
- **Paleta** y estilos: `tailwind.config.ts` y `app/globals.css`

## Marca
- Logo en `public/logo.png`. Puedes reemplazarlo por tu versión final.


## EmailJS (contacto)
1. Crea cuenta en https://www.emailjs.com/
2. Crea un **Service** (Gmail/SMTP) y anota `service_id`.
3. Crea un **Email Template** con variables: `from_name`, `phone`, `reply_to`, `message`, `to_email`.
4. Obtén tu **Public Key**.
5. Crea `.env.local` con:
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
```
6. Reinicia `npm run dev`.

## Google Analytics (GA4)
- Crea una propiedad GA4 y pega tu ID en `NEXT_PUBLIC_GA_ID` dentro de `.env.local`.


## reCAPTCHA v3
1. Crea una clave **Site Key** y **Secret Key** en https://www.google.com/recaptcha/admin/create (elige v3).
2. Agrega a `.env.local`:
```
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=...
RECAPTCHA_SECRET_KEY=...
```
3. El formulario valida con `/api/recaptcha`. Si el `score < 0.5`, se rechaza.

## Eventos GA4
- `whatsapp_click`: se dispara cuando se hace clic en enlaces `wa.me`.
- `contact_form_submit`: se dispara al enviar el formulario con éxito.


## SEO básico incluido
- `app/sitemap.ts`: genera el sitemap con las rutas clave.
- `app/robots.ts`: indica a los bots qué rastrear e incluye el enlace al sitemap.
- Metadatos por página: cada `page.tsx` exporta `metadata` (título, descripción y canonical).

### Importante
- Configura tu URL real en `.env.local`:
```
NEXT_PUBLIC_SITE_URL=https://tudominio.com
```
- Sube el sitio a producción y verifica en **Google Search Console** para acelerar la indexación.
