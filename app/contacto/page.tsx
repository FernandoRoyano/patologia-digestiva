'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { email } from '../site';
import styles from "../styles/contacto.module.css";

const configured = Boolean(process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID && process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID && process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);

export default function ContactoPage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!configured) {
      const data = new FormData(form);
      const params = new URLSearchParams({
        subject: String(data.get("motivo")),
        body: `${data.get("mensaje")}\n\n${data.get("nombre")}\n${data.get("email")}`,
      });
      location.href = `mailto:${email}?${params.toString().replaceAll("+", "%20")}`;
      return;
    }
    setSending(true);
    setError(false);

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      setSent(true);
      form.reset();
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <p className="kicker">Contacto</p>
        <h1 className={styles.title}>¿Tienes dudas antes de reservar?</h1>
        <p className={styles.text}>
          Si tienes dudas sobre el acompañamiento, los planes o el proceso de
          reserva, cuéntamelo en este formulario. Te responderé personalmente
          lo antes posible.
        </p>
      </section>

      <section className={styles.layout}>
        <div className={styles.formWrapper}>
          {sent ? (
            <div role="status" className={styles.successMessage}>
              <h2>Mensaje enviado</h2>
              <p>
                Gracias por escribirme. Te responderé lo antes posible.
              </p>
              <button
                className={styles.submit}
                onClick={() => setSent(false)}
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="nombre">Nombre completo</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  autoComplete="name"
                  placeholder="Escribe tu nombre"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="email">Correo electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder="tucorreo@ejemplo.com"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="motivo">Motivo principal de consulta</label>
                <select id="motivo" name="motivo" required>
                  <option value="">Selecciona una opción</option>
                  <option>Quiero cambiar una cita</option>
                  <option value="Quiero saber qué plan es mejor para mí">Quiero saber qué plan es mejor para mí</option>
                  <option value="Dudas sobre la reserva o horarios">Dudas sobre la reserva o horarios</option>
                  <option value="Otros motivos">Otros motivos</option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="mensaje">Tu pregunta sobre el servicio</label>
                <p id="aviso">No incluyas síntomas, diagnósticos ni informes médicos. <Link className="textlink" href="/privacidad">Política de privacidad</Link></p>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  aria-describedby="aviso"
                  placeholder="Por ejemplo, ¿hay citas por la tarde?"
                  required
                />
              </div>

              {!configured && <p>Se abrirá tu aplicación de correo. Revisa y envía el mensaje desde allí.</p>}
              <button type="submit" className={styles.submit} disabled={sending}>
                {sending ? 'Enviando…' : configured ? 'Enviar mensaje' : 'Preparar correo'}
              </button>

              {error && (
                <p role="alert" className={styles.errorMessage}>
                  Hubo un error al enviar el mensaje. Inténtalo de nuevo o escríbeme directamente al correo.
                </p>
              )}

            </form>
          )}
        </div>

        <aside className={styles.info}>
          <h2>O si lo prefieres…</h2>
          <p>
            También puedes contactar directamente por correo o WhatsApp si te
            resulta más cómodo.
          </p>
          <a className="textlink" href={`mailto:${email}`}>{email}</a>
          <p><a className="textlink" href="https://wa.me/34658959662">Abrir WhatsApp ↗</a></p>
          <p className={styles.small}>
            Horario de atención: Lunes a viernes de 9:00 a 18:00.
          </p>
          <p className={styles.small}>
            Si prefieres reservar directamente una videollamada,{' '}
            <Link href="/reservar" className="textlink">elige día y hora</Link>.
            También puedes usar este correo para cambios o dudas puntuales.
          </p>
        </aside>
      </section>
    </div>
  );
}
