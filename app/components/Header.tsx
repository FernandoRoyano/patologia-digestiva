"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [["/", "Inicio"], ["/servicios", "Servicios"], ["/sobre-mi", "Sobre mí"], ["/blog", "Blog"], ["/contacto", "Contacto"]];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const close = () => setOpen(false);
  useEffect(() => {
    function trackBooking(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href="/reservar"]')) {
        window.dispatchEvent(new Event("booking:click"));
      }
    }
    document.addEventListener("click", trackBooking);
    return () => document.removeEventListener("click", trackBooking);
  }, []);
  if (path.startsWith("/studio")) return null;
  return <header className="mast" onKeyDown={event => {
    if (event.key === "Escape" && open) { close(); toggle.current?.focus(); }
  }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
    <div className="wrap">
      <Link href="/" className="brand" onClick={close}>
        <svg viewBox="0 0 48 52" width="43" height="48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M24 49C24 32 9 32 9 19S20 5 25 3C24 15 31 16 24 26M24 46C41 44 43 27 42 17C26 20 24 30 24 40M17 15Q17 23 24 32M34 28L24 42"/>
        </svg>
        <span>Diego Royano<small>Nutrición digestiva</small></span>
      </Link>
      <button ref={toggle} type="button" className="menu" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="25" height="25" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d={open ? "M4 4L20 20M4 20L20 4" : "M1 6H23M1 12H23M1 18H23"}/></svg>
      </button>
      <nav id="nav" className={open ? "expanded" : ""} aria-label="Principal">
        {links.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={close}>{label}</Link>)}
      </nav>
      <Link href="/reservar" className="action" onClick={close}>Reservar <span>valoración</span><i aria-hidden="true">↗</i></Link>
    </div>
  </header>;
}
