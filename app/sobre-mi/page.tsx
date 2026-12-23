import { Booking, Portrait, StructuredData } from "../components/Practice";
import { person, seo } from "../site";

export const metadata = seo("/sobre-mi", "Sobre mí: dietética y salud digestiva", "La historia de Diego Royano con la colitis ulcerosa y su formación en dietética, nutrición clínica y psicología.");

export default function About() {
  return <>
    <StructuredData data={person}/>
    <section className="wrap intro">
      <div><p className="kicker">Sobre mí</p><h1>Soy Diego Royano, <em>dietista.</em></h1>
      <p>A los 20 años me diagnosticaron colitis ulcerosa. De pronto, algo tan cotidiano como salir a cenar con amigos estaba lleno de dudas.</p>
      <p>Esa experiencia me llevó a estudiar nutrición y psicología. En consulta quiero conocer cómo vives, qué te gusta cocinar y qué te cuesta. Tu experiencia con la enfermedad es única.</p>
      <Booking/></div><Portrait/>
    </section>
    <section className="wash"><div className="wrap block split">
      <h2>Mi formación</h2>
      <ul><li>Técnico Superior en Nutrición Humana y Dietética</li><li>Grado en Psicología</li><li>Máster en Nutrición Clínica</li><li>Máster en Nutrición Clínica Avanzada (ICNS)</li><li>Máster en Recursos Humanos</li></ul>
    </div></section>
  </>;
}
