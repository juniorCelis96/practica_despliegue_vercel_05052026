import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./page.module.css";

const categorias = [
  {
    nombre: "Motor y lubricación",
    detalle: "Filtros, correas, bombas de agua y aceite",
    ref: "MOT",
  },
  {
    nombre: "Frenos",
    detalle: "Pastillas, discos, líquido y sensores",
    ref: "FRN",
  },
  {
    nombre: "Suspensión y dirección",
    detalle: "Amortiguadores, rótulas, terminales",
    ref: "SUS",
  },
  {
    nombre: "Eléctrico e iluminación",
    detalle: "Baterías, alternadores, bujías, LED",
    ref: "ELC",
  },
];

const destacados = [
  {
    nombre: "Kit distribución + bomba agua",
    sku: "KIT-TM-001",
    nota: "Consultá por motor 1.6 / 1.8",
  },
  {
    nombre: "Pastillas delanteras cerámicas",
    sku: "PDG-2847",
    nota: "Varias marcas según chasis",
  },
  {
    nombre: "Amortiguador trasero gas",
    sku: "AMT-GX-92",
    nota: "Par disponible bajo pedido",
  },
  {
    nombre: "Batería 65 Ah garantía 18 meses",
    sku: "BAT-65-L",
    nota: "Entrega con descuento contado",
  },
];

export default function Home() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.topBar}>
        <div className={styles.topBarInner}>
          <span className={styles.topBarItem}>
            <span className={styles.topBarIcon} aria-hidden>
              ◆
            </span>
            Lun. a Vie. 9:00–18:30 · Sáb. 9:00–13:00
          </span>
          <span className={styles.topBarItem}>
            <a href="tel:+541123456789">+54 11 2345-6789</a>
            <span className={styles.topBarSep}>|</span>
            <a href="mailto:ventas@autorepuestos.demo">ventas@autorepuestos.demo</a>
          </span>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.marca}>
            AutoRepuestos
          </Link>

          <Link href="#contacto" className={styles.searchBar}>
            <span className={styles.searchPlaceholder}>
              Buscar repuesto o código…
            </span>
            <span className={styles.searchCta}>Cotizar</span>
          </Link>

          <div className={styles.headerActions}>
            <nav className={styles.nav} aria-label="Principal">
              <Link href="/#destacados">Destacados</Link>
              <Link href="/#categorias">Catálogo</Link>
              <Link href="/#contacto">Contacto</Link>
            </nav>
            <button type="button" className={styles.cartBtn} aria-label="Carrito (vacío)">
              <span className={styles.cartIcon} aria-hidden>
                🛒
              </span>
              <span className={styles.cartLabel}>Carrito</span>
              <span className={styles.cartBadge}>0</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.heroBadge}>Tienda · originales y alternativos</p>
              <h1 id="hero-title" className={styles.heroTitle}>
                Repuestos con stock y pedido a proveedor
              </h1>
              <p className={styles.heroLead}>
                Cotizamos por número de pieza, chasis o fotos. Confirmamos
                compatibilidad antes de cerrar la venta y coordinamos retiro o
                envío.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.btnPrimary} href="#contacto">
                  Cotizar ahora
                </a>
                <a className={styles.btnGhost} href="#destacados">
                  Ver destacados
                </a>
              </div>
            </div>
            <div className={styles.heroPanel} aria-hidden>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>+12</span>
                <span className={styles.heroStatLabel}>años en el rubro</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>48h</span>
                <span className={styles.heroStatLabel}>respuesta típica</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>100%</span>
                <span className={styles.heroStatLabel}>asesoría previa</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.trust} aria-label="Ventajas de comprar con nosotros">
          <div className={styles.trustInner}>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon} aria-hidden>
                ✓
              </span>
              <div>
                <p className={styles.trustTitle}>Compatibilidad verificada</p>
                <p className={styles.trustDesc}>Cruzamos catálogo y chasis</p>
              </div>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon} aria-hidden>
                ⚡
              </span>
              <div>
                <p className={styles.trustTitle}>Pedidos urgentes</p>
                <p className={styles.trustDesc}>Prioridad según disponibilidad</p>
              </div>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon} aria-hidden>
                📦
              </span>
              <div>
                <p className={styles.trustTitle}>Envíos y mostrador</p>
                <p className={styles.trustDesc}>Coordinamos retiro en tienda</p>
              </div>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon} aria-hidden>
                🛡
              </span>
              <div>
                <p className={styles.trustTitle}>Garantía de fábrica</p>
                <p className={styles.trustDesc}>Según marca y tipo de pieza</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="destacados"
          className={styles.section}
          aria-labelledby="dest-title"
        >
          <div className={styles.sectionHead}>
            <div>
              <h2 id="dest-title" className={styles.sectionTitle}>
                Destacados de la semana
              </h2>
              <p className={styles.sectionIntro}>
                Precios finales según disponibilidad y promociones vigentes.
                Solicitá cotización con tu vehículo.
              </p>
            </div>
            <Link href="#contacto" className={styles.sectionLink}>
              Ver todos los rubros →
            </Link>
          </div>
          <ul className={styles.productGrid}>
            {destacados.map((p) => (
              <li key={p.sku} className={styles.productCard}>
                <div className={styles.productVisual} />
                <p className={styles.productSku}>{p.sku}</p>
                <h3 className={styles.productName}>{p.nombre}</h3>
                <p className={styles.productNote}>{p.nota}</p>
                <div className={styles.productFooter}>
                  <span className={styles.price}>Consultar</span>
                  <a className={styles.btnSmall} href="#contacto">
                    Cotizar
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="categorias"
          className={`${styles.section} ${styles.sectionAlt}`}
          aria-labelledby="cat-title"
        >
          <div className={styles.sectionInner}>
            <h2 id="cat-title" className={styles.sectionTitle}>
              Catálogo por rubro
            </h2>
            <p className={styles.sectionIntro}>
              Navegá por familia de producto. Si no figura tu pieza, igual
              podemos importarla o cruzar equivalentes.
            </p>
            <ul className={styles.catGrid}>
              {categorias.map((c) => (
                <li key={c.nombre} className={styles.catCard}>
                  <span className={styles.catRef}>{c.ref}</span>
                  <h3 className={styles.catTitle}>{c.nombre}</h3>
                  <p className={styles.catText}>{c.detalle}</p>
                  <a className={styles.catLink} href="#contacto">
                    Consultar en este rubro
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contacto" className={styles.contactSection}>
          <div className={styles.contactInner}>
            <div className={styles.contactAside}>
              <p className={styles.contactKicker}>Contacto y cotizaciones</p>
              <h2 className={styles.contactTitle}>Escribinos con los datos del vehículo</h2>
              <p className={styles.contactLead}>
                Respondemos por correo o WhatsApp. Incluí todo lo que sepas:
                código de pieza, kilometraje, síntomas o fotos.
              </p>
              <ul className={styles.contactList}>
                <li>
                  <strong>WhatsApp</strong>
                  <a href="https://wa.me/5491123456789">+54 9 11 2345-6789</a>
                </li>
                <li>
                  <strong>Email</strong>
                  <a href="mailto:ventas@autorepuestos.demo">ventas@autorepuestos.demo</a>
                </li>
                <li>
                  <strong>Local</strong>
                  <span>Av. Corrientes 1234, CABA · Mostrador</span>
                </li>
              </ul>
            </div>
            <div className={styles.contactFormCard}>
              <h3 className={styles.formCardTitle}>Formulario de consulta</h3>
              <p className={styles.formCardSub}>
                Campos obligatorios marcados en el validador al enviar.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
