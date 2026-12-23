import styles from "./FiscalDetails.module.css";

const name = process.env.LEGAL_NAME?.trim();
const nif = process.env.LEGAL_NIF?.trim();
const address = process.env.LEGAL_ADDRESS?.trim();

// Cambiar el bloque completo evita atribuir un NIF de ejemplo al titular real.
const details = name && nif && address
  ? { name, nif, address, registration: process.env.LEGAL_REGISTRATION?.trim(), demo: false }
  : {
      name: "Consulta de Nutrición Ejemplo, S. L.",
      nif: "B-0000000-X (ficticio)",
      address: "Calle de Ejemplo, 12, 2.º A · 00000 Villa Ficticia, España",
      registration: "Registro Mercantil de Ejemplo · Tomo 000, folio 00, hoja DEMO-001",
      demo: true,
    };

export function FiscalDetails() {
  return <section className={styles.sheet} aria-label="Identificación fiscal">
    {details.demo && <div className={styles.notice}>
      <strong>Datos ficticios de prueba</strong>
      Estos datos no identifican al titular real. No los uses para facturas, pagos ni comunicaciones legales.
    </div>}
    <dl>
      <div><dt>Nombre o razón social</dt><dd>{details.name}</dd></div>
      <div><dt>NIF</dt><dd>{details.nif}</dd></div>
      <div><dt>Domicilio fiscal</dt><dd>{details.address}</dd></div>
      {details.registration && <div><dt>Datos registrales</dt><dd>{details.registration}</dd></div>}
    </dl>
  </section>;
}
