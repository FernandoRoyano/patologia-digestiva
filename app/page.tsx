import Link from "next/link";
import { Booking, Plans, Portrait, Specialties, StructuredData } from "./components/Practice";
import { person, seo } from "./site";

export const metadata = seo("/", "Nutrición digestiva online | Diego Royano", "Diego Royano, dietista. Acompañamiento online para colitis ulcerosa, SIBO e intolerancias. Reserva una valoración gratuita de 30 minutos.");

export default function Home() {
  return <>
    <StructuredData data={person}/>
    <section className="wrap intro">
      <div>
        <p className="kicker">Nutrición digestiva online</p>
        <h1>Vuelve a disfrutar<br/> de la comida <br/><em>con tranquilidad.</em></h1>
        <p>Soy Diego Royano, dietista. Si tienes colitis ulcerosa, SIBO o intolerancias, te ayudo a adaptar tu alimentación sin renunciar a lo que disfrutas.</p>
        <div className="choices"><Booking/><Link className="textlink" href="#planes">Ver planes y precios</Link></div>
        <p className="note"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 5V12L17 15"/></svg>30 min por videollamada · Sin compromiso</p>
      </div>
      <Portrait/>
    </section>
    <Specialties/>
    <section className="wrap block">
      <p className="kicker">Cómo trabajamos</p><h2>De la primera llamada a tu día a día</h2>
      <ol className="steps">
        <li><h3>Nos conocemos</h3>En una videollamada gratuita hablamos de lo que te preocupa y resolvemos tus dudas sobre los planes.</li>
        <li><h3>Preparamos tu plan</h3>Si decides continuar, revisamos tus hábitos, tus gustos y tus horarios para acordar cambios concretos.</li>
        <li><h3>Revisamos juntos</h3>Según el plan elegido, resolvemos dudas por correo o dedicamos sesiones a ajustar lo que necesites.</li>
      </ol>
    </section>
    <section className="story"><div className="wrap block split">
      <h2>Yo también <em>estuve ahí.</em></h2>
      <div><p>A los 20 años me diagnosticaron colitis ulcerosa. Recuerdo lo difícil que era decidir qué comer y la incertidumbre de hacer planes fuera de casa.</p>
      <p>Hoy combino mi formación en dietética y psicología para ayudarte a tomar esas decisiones con más confianza.</p>
      <Link href="/sobre-mi" className="textlink">Mi historia y formación →</Link></div>
    </div></section>
    <Plans/>
    <section className="wash"><div className="wrap block split">
      <div><h2>Antes de reservar</h2><Booking/></div>
      <div>
        <details><summary>¿Qué incluye la valoración gratuita?</summary>Son 30 minutos para conocernos y ver si puedo ayudarte. La pauta personalizada se prepara en la consulta de pago.</details>
        <details><summary>¿Tengo que elegir un plan antes?</summary>Puedes esperar a la llamada para decidir si quieres continuar y qué seguimiento encaja contigo.</details>
        <details><summary>¿Sustituye a mi consulta de digestivo?</summary>El acompañamiento nutricional complementa tu atención médica. El diagnóstico y los cambios de medicación corresponden a tu equipo médico.</details>
        <details><summary>¿Cómo cambio una cita?</summary>Utiliza el enlace de tu correo de confirmación o <Link className="textlink" href="/contacto">escríbeme</Link> para buscar otro horario.</details>
        <Link className="textlink" href="/blog">Leer artículos sobre salud digestiva →</Link>
      </div>
    </div></section>
  </>;
}
