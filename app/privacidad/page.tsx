import Link from "next/link";
import { email, seo } from "../site";

export const metadata = seo("/privacidad", "Política de privacidad", "Información sobre los datos de contacto y reserva, proveedores y ejercicio de derechos.");

export default function Privacy() {
  return <article className="wrap prose">
    <h1>Política de privacidad</h1>
    <p>Responsable del contacto y las reservas: Diego Royano. Puedes escribir a <a href={`mailto:${email}`}>{email}</a>.</p>
    <p>Para consultas sobre facturas, visita la sección de <Link href="/datos-fiscales">datos fiscales</Link>.</p>
    <h2>Contacto y citas</h2>
    <p>El nombre, correo, motivo y mensaje se utilizan para responder a tu solicitud y gestionar las citas que pidas, como medidas previas a la contratación a petición tuya. Utiliza estos canales únicamente para dudas administrativas. Evita enviar información clínica.</p>
    <p>Los datos se conservarán mientras se tramita la solicitud y durante los plazos necesarios para atender obligaciones legales y posibles reclamaciones.</p>
    <h2>Servicios externos</h2>
    <p>Vercel aloja el sitio y puede procesar datos técnicos como tu dirección IP. Los mensajes se gestionan mediante Gmail y, si está activado el envío web, EmailJS. Si eliges WhatsApp, tu comunicación pasa por ese servicio.</p>
    <p>Solo al abrir el calendario se establece conexión con <a href="https://calendly.com/privacy">Calendly</a>, que gestiona la reserva y puede utilizar cookies. Revisa las preferencias que ofrece el calendario. Estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. Puedes solicitar información sobre las garantías aplicables por correo.</p>
    <h2>Tus derechos</h2>
    <p>Puedes solicitar acceso, rectificación, supresión, limitación, oposición o portabilidad cuando proceda escribiendo al correo indicado. También puedes presentar una reclamación ante la <a href="https://www.aepd.es/">Agencia Española de Protección de Datos</a>.</p>
  </article>;
}
