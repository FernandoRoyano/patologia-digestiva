import type { Metadata } from "next";

export const origin = new URL(process.env.SITE_URL || "https://patologia-digestiva.vercel.app");
export const email = "royanocabrerodiego@gmail.com";
export const person = { "@type": "Person", name: "Diego Royano", jobTitle: "Dietista", url: `${origin}sobre-mi` };

export function seo(path: string, title: string, description: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, locale: "es_ES", images: ["/diego.jpg"] },
  };
}

export const specialties = [
  {
    slug: "colitis-ulcerosa", name: "Colitis ulcerosa",
    intro: "Adaptar tus comidas a las distintas etapas de la enfermedad.",
    detail: "Comer durante un brote puede plantear dudas distintas a las que aparecen en remisión. Revisamos qué toleras, cómo cubres tus necesidades y qué alimentos has dejado de comer por miedo.",
    example: "Si llevas meses evitando comer fuera, podemos preparar opciones para el menú del trabajo y acordar qué cambios revisar en la siguiente sesión.",
    limit: "Ante un posible brote, contacta con tu equipo médico. La consulta nutricional complementa el seguimiento de digestivo.",
  },
  {
    slug: "sibo", name: "SIBO",
    intro: "Organizar tus comidas durante el tratamiento y la reintroducción de alimentos.",
    detail: "Si tienes un diagnóstico de sobrecrecimiento bacteriano del intestino delgado, revisamos las pautas médicas que ya sigues, lo que comes y cómo encaja en tus horarios.",
    example: "Si has reducido mucho la variedad de tu dieta, hacemos una lista de los alimentos que echas de menos y planificamos cómo valorar tu tolerancia de forma gradual.",
    limit: "El diagnóstico del SIBO y el tratamiento farmacológico corresponden a tu equipo médico.",
  },
  {
    slug: "intolerancias-alimentarias", name: "Intolerancias alimentarias",
    intro: "Aprender a leer etiquetas y encontrar alternativas que te gusten.",
    detail: "Partimos de tus intolerancias identificadas y revisamos qué alimentos, cantidades y preparaciones te resultan más cómodos. Buscamos alternativas que encajen con tus gustos y presupuesto.",
    example: "Si tienes intolerancia a la lactosa, revisamos juntos tus desayunos habituales y las etiquetas de los productos que compras para decidir qué puedes conservar y qué conviene adaptar.",
    limit: "Una alergia alimentaria requiere una valoración diferente. Si sospechas una alergia, consulta con el especialista antes de probar alimentos.",
  },
  {
    slug: "inflamacion-intestinal", name: "Inflamación intestinal",
    intro: "Revisar tu alimentación y tus hábitos junto con las recomendaciones médicas.",
    detail: "Si te han diagnosticado un proceso inflamatorio intestinal, trabajamos a partir de las indicaciones de tu especialista y las dificultades que encuentras para comer en tu día a día.",
    example: "Si los horarios de trabajo dificultan tus comidas, podemos organizar una semana de recetas sencillas y revisar las cantidades y texturas que toleras mejor.",
    limit: "La sensación de hinchazón por sí sola no confirma inflamación intestinal. Si tienes molestias persistentes, solicita una valoración médica.",
  },
];
