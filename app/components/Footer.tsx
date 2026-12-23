import Link from "next/link";
import { email } from "../site";

export function Footer() {
  return <footer className="base">
    <div className="wrap">
      <div><strong>Diego Royano</strong><p>Dietista · Consulta online</p></div>
      <div><Link href="/servicios#planes">Planes y precios</Link><Link href="/reservar">Reservar valoración</Link></div>
      <div><a href={`mailto:${email}`}>{email}</a><a href="https://wa.me/34658959662" rel="noreferrer">Contactar por WhatsApp ↗</a></div>
      <div><Link href="/privacidad">Privacidad</Link><Link href="/aviso-legal">Aviso legal</Link><Link href="/datos-fiscales">Datos fiscales</Link></div>
    </div>
  </footer>;
}
