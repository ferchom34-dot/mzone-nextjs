"use client";
import { useState } from "react";
import emailjs from "emailjs-com";
// @ts-ignore
declare global { interface Window { grecaptcha?: any; gtag?: any; } }

export default function ContactForm(){
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget as HTMLFormElement;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID as string;
    const userId = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string;

    try{
      // reCAPTCHA v3
      if (!window.grecaptcha) throw new Error('reCAPTCHA not loaded');
      const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string;
      const token = await window.grecaptcha.execute(siteKey, { action: 'submit' });
      const verify = await fetch('/api/recaptcha', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({token}) });
      const resultVerify = await verify.json();
      if(!resultVerify.success || (typeof resultVerify.score === 'number' && resultVerify.score < 0.5)) {
        throw new Error('Validación reCAPTCHA fallida');
      }

      const result = await emailjs.sendForm(serviceId, templateId, form, userId);
      if(result.status === 200){
        setStatus("sent");
        setMessage("¡Gracias! Hemos recibido tu mensaje y te contactaremos pronto.");
        form.reset();
        // GA event
        if (window.gtag) window.gtag('event', 'contact_form_submit', { event_category: 'engagement' });
      } else {
        throw new Error("EmailJS no respondió con 200.");
      }
    }catch(err){
      console.error(err);
      setStatus("error");
      setMessage("Ocurrió un problema al enviar. Intenta de nuevo más tarde.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Nombre</label>
          <input name="from_name" required className="w-full rounded-xl p-3 text-brand-primary" placeholder="Tu nombre"/>
        </div>
        <div>
          <label className="block text-sm mb-1">Teléfono</label>
          <input name="phone" required className="w-full rounded-xl p-3 text-brand-primary" placeholder="317 461 0636"/>
        </div>
      </div>
      <div>
        <label className="block text-sm mb-1">Email (opcional)</label>
        <input name="reply_to" type="email" className="w-full rounded-xl p-3 text-brand-primary" placeholder="tucorreo@dominio.com"/>
      </div>
      <div>
        <label className="block text-sm mb-1">Mensaje / Descripción</label>
        <textarea name="message" required className="w-full rounded-xl p-3 text-brand-primary min-h-[120px]" placeholder="Cuéntanos qué necesitas"></textarea>
      </div>

      <button disabled={status==="sending"} className="btn btn-accent">
        {status==="sending" ? "Enviando..." : "Enviar mensaje"}
      </button>

      {status!=="idle" && (
        <p className={"mt-2 text-sm " + (status==="sent" ? "text-green-300" : status==="error" ? "text-red-300" : "text-white/80")}>
          {message}
        </p>
      )}

      {/* Hidden fields for template mapping */}
      <input type="hidden" name="to_email" value="mesias.fo07@gmail.com"/>
    </form>
  );
}
