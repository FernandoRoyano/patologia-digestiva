import Link from "next/link";
import { seo } from "../site";
import Calendar from "./Calendar";

export const metadata = seo("/reservar", "Reservar valoración gratuita online", "Elige fecha y hora para tu primera videollamada de 30 minutos con Diego Royano. Sin compromiso.");

export default function Reserve() {
  return <section className="wrap lead">
    <p className="kicker">Videollamada · 30 minutos</p>
    <h1>Tu valoración gratuita</h1>
    <p>Hablaremos de tus objetivos y del tipo de apoyo que buscas. Después podrás decidir si quieres empezar un plan.</p>
    <p>¿Ya eres paciente? <Link href="/contacto" className="textlink">Pide tu seguimiento o cambia una cita.</Link></p>
    <Calendar/>
  </section>;
}
