import Link from "next/link";
import Image from "next/image";
import { specialties } from "../site";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

export function Booking() {
  return <Link className="action" href="/reservar">Reservar valoración gratuita <i aria-hidden="true">→</i></Link>;
}

export function Portrait() {
  return <div className="portrait">
    <div><Image src="/diego.webp" alt="Diego Royano, dietista" fill unoptimized preload /></div>
    <svg viewBox="0 0 165 275" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M10 272C44 163 123 143 129 28M56 185Q52 163 46 151M87 143L116 132M110 101L99 72M36 217L77 208"/>
      <path d="M124 65Q101 38 134 3Q149 47 124 65ZM100 79Q69 62 77 18Q104 40 100 79ZM111 101Q148 93 161 55Q121 63 111 101ZM108 136Q157 141 164 111Q135 107 108 136ZM48 159Q18 148 15 104Q49 117 48 159ZM66 169Q78 116 48 85Q38 127 66 169ZM65 211Q112 219 141 177Q90 173 65 211ZM27 236Q30 199 2 170Q-1 214 27 236Z"/>
    </svg>
  </div>;
}

export function Specialties() {
  return <section className="wash"><div className="wrap block split">
    <div><p className="kicker">Especialidades</p><h2>¿En qué puedo ayudarte?</h2></div>
    <div>{specialties.map(s => <Link className="topic" href={`/${s.slug}`} key={s.slug}>
      <h3>{s.name}</h3><p>{s.intro}</p><span aria-hidden="true">↗</span>
    </Link>)}</div>
  </div></section>;
}

export function Plans() {
  const plans = [
    ["Básico", "100 €", "Pago único", "Una sesión individual, pautas personalizadas y atención por correo para tus primeras dudas."],
    ["Intermedio", "249 €", "3 meses", "Sesión inicial, estudio de tu caso y cuatro sesiones de seguimiento. Soporte por correo o WhatsApp."],
    ["Avanzado", "450 €", "6 meses", "Sesión inicial, seis seguimientos mensuales y ajustes del plan con apoyo continuo por WhatsApp."],
  ];
  return <section id="planes" className="wrap block">
    <p className="kicker">Planes y precios</p><h2>Elige cuánto apoyo necesitas</h2>
    <p>La valoración de 30 minutos es gratuita. Si decides continuar, estos son los precios con impuestos incluidos.</p>
    <div className="offers">{plans.map(([name, price, period, detail]) =>
      <article key={name}><h3>{name}</h3><p><strong>{price}</strong> · {period}</p><p>{detail}</p>
        <Link className="textlink" href="/reservar">Reservar valoración gratuita →</Link>
      </article>)}</div>
  </section>;
}
