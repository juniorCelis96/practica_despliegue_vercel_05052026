import Link from "next/link";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandBlock}>
            <p className={styles.logo}>AutoRepuestos</p>
            <p className={styles.tagline}>
              Tienda especializada en repuestos con stock rotativo y pedidos a
              proveedor. Asesoría técnica antes de la compra.
            </p>
            <div className={styles.payments} aria-label="Medios de pago aceptados">
              <span className={styles.pill}>Efectivo</span>
              <span className={styles.pill}>Transferencia</span>
              <span className={styles.pill}>Débito / crédito</span>
              <span className={styles.pill}>Mercado Pago</span>
            </div>
          </div>

          <div>
            <p className={styles.colTitle}>Tienda</p>
            <ul className={styles.list}>
              <li>
                <Link href="/#destacados">Destacados</Link>
              </li>
              <li>
                <Link href="/#categorias">Categorías</Link>
              </li>
              <li>
                <Link href="/#contacto">Cotización</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={styles.colTitle}>Ayuda</p>
            <ul className={styles.list}>
              <li>
                <Link href="/#contacto">Estado de pedido</Link>
              </li>
              <li>
                <Link href="/#contacto">Garantías</Link>
              </li>
              <li>
                <Link href="/#contacto">Cambios y devoluciones</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={styles.colTitle}>Contacto</p>
            <ul className={styles.list}>
              <li>Lun. a Vie. 9:00–18:30</li>
              <li>Sáb. 9:00–13:00</li>
              <li>
                <a href="tel:+541123456789">+54 11 2345-6789</a>
              </li>
              <li>
                <a href="mailto:ventas@autorepuestos.demo">ventas@autorepuestos.demo</a>
              </li>
            </ul>
          </div>
        </div>

        <div id="privacidad" className={`${styles.privacy} ${styles.privacyBox}`}>
          <p className={styles.privacyTitle}>Política de privacidad (resumen)</p>
          <p className={styles.privacyText}>
            Los datos del formulario se usan únicamente para contactarte respecto
            a tu consulta de repuestos. No vendemos listas de contactos. Podés
            solicitar acceso o baja escribiendo al correo indicado arriba. En
            producción conviene publicar el texto legal completo elaborado por
            un asesor.
          </p>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {year} AutoRepuestos. Todos los derechos reservados.</span>
        <div className={styles.legal}>
          <Link href="#privacidad">Privacidad</Link>
          <Link href="#privacidad">Términos</Link>
        </div>
      </div>
    </footer>
  );
}
