"use client";

import { useState, type FormEvent } from "react";
import styles from "./contact-form.module.css";

type FieldErrors = Record<string, string>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setFormError(null);
    setFieldErrors({});
    setStatus("loading");

    const fd = new FormData(form);
    const payload = {
      nombre: String(fd.get("nombre") ?? ""),
      email: String(fd.get("email") ?? ""),
      telefono: String(fd.get("telefono") ?? ""),
      marca: String(fd.get("marca") ?? ""),
      modelo: String(fd.get("modelo") ?? ""),
      anio: String(fd.get("anio") ?? ""),
      mensaje: String(fd.get("mensaje") ?? ""),
      privacidad: fd.get("privacidad") === "on",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { errors?: FieldErrors; ok?: boolean };

      if (!res.ok) {
        if (data.errors) setFieldErrors(data.errors);
        else setFormError("No pudimos enviar el formulario. Probá de nuevo.");
        setStatus("idle");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setFormError("Error de red. Revisá tu conexión e intentá otra vez.");
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div className={styles.success} role="status">
        <p className={styles.successTitle}>Consulta recibida</p>
        <p>
          Gracias por escribirnos. En breve un asesor se comunica por WhatsApp o
          correo con cotización o dudas sobre compatibilidad.
        </p>
        <div className={styles.actions} style={{ marginTop: "1rem" }}>
          <button
            type="button"
            className={styles.submit}
            onClick={() => setStatus("idle")}
          >
            Enviar otra consulta
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row2}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="nombre">
            Nombre y apellido
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            className={`${styles.input} ${fieldErrors.nombre ? styles.inputError : ""}`}
            aria-invalid={!!fieldErrors.nombre}
            aria-describedby={fieldErrors.nombre ? "err-nombre" : undefined}
          />
          {fieldErrors.nombre ? (
            <span id="err-nombre" className={styles.error}>
              {fieldErrors.nombre}
            </span>
          ) : null}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={`${styles.input} ${fieldErrors.email ? styles.inputError : ""}`}
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? "err-email" : undefined}
          />
          {fieldErrors.email ? (
            <span id="err-email" className={styles.error}>
              {fieldErrors.email}
            </span>
          ) : null}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="telefono">
          Teléfono / WhatsApp
        </label>
        <input
          id="telefono"
          name="telefono"
          type="tel"
          autoComplete="tel"
          placeholder="Ej. +54 11 2345-6789"
          className={`${styles.input} ${fieldErrors.telefono ? styles.inputError : ""}`}
          aria-invalid={!!fieldErrors.telefono}
          aria-describedby="hint-tel err-telefono"
        />
        <span id="hint-tel" className={styles.hint}>
          Usamos este número para coordinar entrega o dudas puntuales.
        </span>
        {fieldErrors.telefono ? (
          <span id="err-telefono" className={styles.error}>
            {fieldErrors.telefono}
          </span>
        ) : null}
      </div>

      <div className={styles.row2}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="marca">
            Marca del vehículo
          </label>
          <input
            id="marca"
            name="marca"
            type="text"
            autoComplete="off"
            placeholder="Ej. Volkswagen"
            className={`${styles.input} ${fieldErrors.marca ? styles.inputError : ""}`}
            aria-invalid={!!fieldErrors.marca}
            aria-describedby={fieldErrors.marca ? "err-marca" : undefined}
          />
          {fieldErrors.marca ? (
            <span id="err-marca" className={styles.error}>
              {fieldErrors.marca}
            </span>
          ) : null}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="modelo">
            Modelo
          </label>
          <input
            id="modelo"
            name="modelo"
            type="text"
            autoComplete="off"
            placeholder="Ej. Gol Trend"
            className={`${styles.input} ${fieldErrors.modelo ? styles.inputError : ""}`}
            aria-invalid={!!fieldErrors.modelo}
            aria-describedby={fieldErrors.modelo ? "err-modelo" : undefined}
          />
          {fieldErrors.modelo ? (
            <span id="err-modelo" className={styles.error}>
              {fieldErrors.modelo}
            </span>
          ) : null}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="anio">
          Año <span className={styles.optional}>(opcional)</span>
        </label>
        <input
          id="anio"
          name="anio"
          type="text"
          inputMode="numeric"
          maxLength={4}
          placeholder="Ej. 2018"
          className={`${styles.input} ${fieldErrors.anio ? styles.inputError : ""}`}
          aria-invalid={!!fieldErrors.anio}
          aria-describedby={fieldErrors.anio ? "err-anio" : undefined}
        />
        {fieldErrors.anio ? (
          <span id="err-anio" className={styles.error}>
            {fieldErrors.anio}
          </span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="mensaje">
          Qué necesitás
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          className={`${styles.textarea} ${fieldErrors.mensaje ? styles.textareaError : ""}`}
          placeholder="Código de pieza, descripción del fallo, fotos si las tenés…"
          aria-invalid={!!fieldErrors.mensaje}
          aria-describedby="hint-msg err-mensaje"
        />
        <span id="hint-msg" className={styles.hint}>
          Mientras más datos (motor, chasis, km), más precisa es la respuesta.
        </span>
        {fieldErrors.mensaje ? (
          <span id="err-mensaje" className={styles.error}>
            {fieldErrors.mensaje}
          </span>
        ) : null}
      </div>

      <div className={styles.field}>
        <div className={styles.checkboxRow}>
          <input
            id="privacidad"
            name="privacidad"
            type="checkbox"
            value="on"
            className={styles.checkbox}
            aria-invalid={!!fieldErrors.privacidad}
            aria-describedby={fieldErrors.privacidad ? "err-priv" : undefined}
          />
          <label className={styles.checkboxLabel} htmlFor="privacidad">
            Acepto la{" "}
            <a href="#privacidad">política de privacidad</a> y el uso de mis
            datos solo para responder esta consulta.
          </label>
        </div>
        {fieldErrors.privacidad ? (
          <span id="err-priv" className={styles.error}>
            {fieldErrors.privacidad}
          </span>
        ) : null}
      </div>

      {formError ? <p className={styles.formError}>{formError}</p> : null}

      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={status === "loading"}>
          {status === "loading" ? (
            <>
              <span className={styles.spinner} aria-hidden />
              Enviando…
            </>
          ) : (
            "Enviar consulta"
          )}
        </button>
      </div>
    </form>
  );
}
