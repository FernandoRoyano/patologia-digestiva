import { Plans, Specialties } from "../components/Practice";
import { seo } from "../site";

export const metadata = seo("/servicios", "Consulta de nutrición digestiva: planes y precios", "Compara sesiones y seguimiento online desde 100 €. Conoce las especialidades y reserva tu primera valoración gratuita.");

export default function Services() {
  return <>
    <div className="wrap lead"><p className="kicker">Servicios online</p><h1>Consulta de nutrición digestiva</h1>
      <p>Empezamos con una videollamada gratuita para conocer tus objetivos. Después puedes elegir entre una consulta puntual o varios meses de seguimiento.</p>
      <a className="textlink" href="#planes">Comparar planes y precios ↓</a>
    </div>
    <Specialties/><Plans/>
  </>;
}
