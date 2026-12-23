import { notFound } from "next/navigation";
import Link from "next/link";
import { Booking, StructuredData } from "../components/Practice";
import { specialties, person, seo } from "../site";

type Props = { params: Promise<{ especialidad: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => specialties.map(s => ({ especialidad: s.slug }));

async function getTopic({ params }: Props) {
  const { especialidad } = await params;
  return specialties.find(item => item.slug === especialidad) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const topic = await getTopic(props);
  return seo(`/${topic.slug}`, `${topic.name}: nutrición online`, `${topic.intro} Consulta nutricional con Diego Royano. Valoración inicial gratuita.`);
}

export default async function Topic(props: Props) {
  const topic = await getTopic(props);
  return <article className="wrap prose">
    <StructuredData data={{ "@type": "Service", name: `Nutrición online: ${topic.name}`, description: topic.intro, provider: person }}/>
    <Link className="textlink" href="/servicios">← Servicios</Link>
    <h1>{topic.name}</h1><p>{topic.detail}</p>
    <h2>Un ejemplo en consulta</h2><p>{topic.example}</p><p>{topic.limit}</p>
    <h2>Cómo empezar</h2><p>La valoración online dura 30 minutos. Si quieres continuar, puedes elegir una consulta desde 100 € o un plan de seguimiento.</p>
    <div className="choices"><Booking/><Link className="textlink" href="/servicios#planes">Ver planes y precios</Link></div>
  </article>;
}
