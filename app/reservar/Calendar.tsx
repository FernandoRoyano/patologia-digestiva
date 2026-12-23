"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const calendar = "https://calendly.com/royanocabrerodiego/30min";

export default function Calendar() {
  const [active, setActive] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== "https://calendly.com" || !frame.current || event.source !== frame.current.contentWindow) return;
      if (event.data?.event === "calendly.event_scheduled") {
        window.dispatchEvent(new Event("booking:confirmed"));
      }
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  return <>
    <p>Al abrir el calendario te conectas a Calendly. Introduce solo los datos necesarios para la cita. <Link className="textlink" href="/privacidad">Privacidad</Link></p>
    <div className="choices">
      {!active && <button className="action" onClick={() => setActive(true)}>Elegir día y hora →</button>}
      <a className="textlink" href={calendar} target="_blank" rel="noreferrer">Abrir Calendly en otra pestaña ↗</a>
    </div>
    {active && <>
      <p>Selecciona la reunión de 30 minutos («30 Minute Meeting»), elige un día y comprueba la zona horaria antes de confirmar.</p>
      <iframe ref={frame} className="calendar" title="Calendario de valoración gratuita" src={`${calendar}?embed_domain=${encodeURIComponent(location.hostname)}&embed_type=Inline&primary_color=174c45`} onLoad={() => window.dispatchEvent(new Event("booking:loaded"))}/>
    </>}
  </>;
}
