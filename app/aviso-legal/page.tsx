import Link from "next/link";
import { email, seo } from "../site";

export const metadata = seo("/aviso-legal", "Aviso legal", "Titular, contacto, condiciones de uso y alcance de la información nutricional.");

export default function Legal() {
  return <article className="wrap prose">
    <h1>Aviso legal</h1>
    <p>Titular: {process.env.LEGAL_NAME || "Diego Royano"}. Contacto: <a href={`mailto:${email}`}>{email}</a>.</p>
    {process.env.LEGAL_NIF && <p>NIF: {process.env.LEGAL_NIF}</p>}
    {process.env.LEGAL_ADDRESS && <p>Domicilio profesional: {process.env.LEGAL_ADDRESS}</p>}
    {process.env.LEGAL_REGISTRATION && <p>{process.env.LEGAL_REGISTRATION}</p>}
    <h2>Información nutricional</h2>
    <p>Esta web informa sobre los servicios de acompañamiento nutricional online. Los artículos son divulgativos. Para obtener un diagnóstico o modificar un tratamiento, consulta con tu equipo médico. Este canal no atiende urgencias.</p>
    <h2>Servicios</h2>
    <p>La reserva de la valoración gratuita no implica contratar un plan. Puedes consultar los <Link href="/servicios#planes">precios con impuestos incluidos</Link> y solicitar las condiciones antes de contratar.</p>
    <h2>Datos personales</h2>
    <p>Consulta la <Link href="/privacidad">política de privacidad</Link> para conocer el tratamiento de los datos de contacto y reserva.</p>
  </article>;
}
