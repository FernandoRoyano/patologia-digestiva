import { seo } from "../site";

export const metadata = seo("/contacto", "Contacto y cambios de cita", "Consulta horarios, precios y dudas sobre la reserva de tu sesión de nutrición online con Diego Royano.");
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
