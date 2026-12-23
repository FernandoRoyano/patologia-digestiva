import { safeFetch, isSanityConfigured } from "@/sanity/lib/client";
import { postsQuery, postSlugsQuery, postBySlugQuery } from "@/sanity/lib/queries";
import type { SanityPost } from "../types/sanity";

const slug = "como-manejar-un-brote-de-colitis-ulcerosa";
const title = "Qué es la colitis ulcerosa y qué tipos hay";
const description = "Qué partes del intestino puede afectar y por qué se habla de brotes y remisión.";
const preview: SanityPost = {
  _id: slug, title, description, date: "2026-01-22", featured: true,
  slug: { _type: "slug", current: slug },
  category: { _id: "colitis", title: "Colitis ulcerosa", slug: { _type: "slug", current: "colitis-ulcerosa" }, color: "#174c45" },
  content: [
    "La colitis ulcerosa es una enfermedad inflamatoria crónica del intestino grueso que afecta al recto y puede extenderse por el colon. La extensión y la actividad son dos aspectos diferentes de la enfermedad.",
    "Qué significa la extensión",
    "Cuando la inflamación se limita al recto se llama proctitis. En la colitis izquierda también afecta a la parte izquierda del colon. Si alcanza todo el colon se habla de pancolitis.",
    "Brotes y remisión",
    "La enfermedad puede alternar periodos de actividad, llamados brotes, con etapas de remisión. El equipo de digestivo valora la actividad teniendo en cuenta los síntomas y las pruebas necesarias.",
    "Si sospechas un brote, contacta con tu equipo médico. Mantén el seguimiento incluso cuando te encuentres bien y consulta cualquier cambio de tratamiento.",
  ].map((text, i) => ({
    _type: "block", _key: `block${i}`, style: i === 1 || i === 3 ? "h2" : "normal",
    children: [{ _type: "span", _key: `span${i}`, text, marks: [] }], markDefs: [],
  })),
};

function editorial(post: SanityPost) {
  if (post.slug.current !== slug || post.title !== "Cómo manejar un brote de Colitis Ulcerosa") return post;
  return { ...post, title, description, content: post.content?.filter(block => {
    const text = block.children?.map(child => child.text).join("").trim();
    return text !== "Contenido:" && !text?.startsWith("Extracto:");
  }) };
}

export async function slugs() {
  return isSanityConfigured ? (await safeFetch<string[]>(postSlugsQuery) ?? []) : [slug];
}

export async function articles() {
  return isSanityConfigured ? (await safeFetch<SanityPost[]>(postsQuery) ?? []).map(editorial) : [preview];
}

export async function article(current: string) {
  if (!isSanityConfigured) return current === slug ? preview : null;
  const post = await safeFetch<SanityPost>(postBySlugQuery, { slug: current });
  return post && editorial(post);
}
