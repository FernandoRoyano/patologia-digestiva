import Link from "next/link";
import { FiscalDetails } from "../components/FiscalDetails";
import { email, seo } from "../site";

export const metadata = {
  ...seo("/datos-fiscales", "Datos fiscales", "Información fiscal y contacto para consultas sobre facturación."),
  robots: { index: false, follow: true },
};

export default function FiscalPage() {
  return <article className="wrap prose">
    <p className="kicker">Facturación</p>
    <h1>Datos fiscales</h1>
    <FiscalDetails />
    <h2>¿Necesitas una factura?</h2>
    <p>Escribe a <a href={`mailto:${email}?subject=Facturaci%C3%B3n`}>{email}</a> e indica la fecha de tu consulta. Evita incluir datos de salud en el mensaje.</p>
    <p><Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Política de privacidad</Link></p>
  </article>;
}
