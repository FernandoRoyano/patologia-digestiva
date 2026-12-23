import type { MetadataRoute } from "next";
import { origin, specialties } from "./site";
import { slugs } from "./blog/articles";

export const revalidate = 300;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return ["", "servicios", "sobre-mi", "contacto", "reservar", "blog", "privacidad", "aviso-legal",
    ...specialties.map(s => s.slug), ...(await slugs()).map(slug => `blog/${slug}`)]
    .map(path => ({ url: new URL(path, origin).href }));
}
