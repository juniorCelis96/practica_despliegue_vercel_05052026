import { NextResponse } from "next/server";

type Body = {
  nombre?: string;
  email?: string;
  telefono?: string;
  marca?: string;
  modelo?: string;
  anio?: string;
  mensaje?: string;
  privacidad?: boolean;
};

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json(
      { errors: { _form: "Solicitud inválida." } },
      { status: 400 },
    );
  }

  const errors: Record<string, string> = {};

  const nombre = (body.nombre ?? "").trim();
  if (nombre.length < 2) errors.nombre = "Ingresá al menos 2 caracteres.";
  if (nombre.length > 120) errors.nombre = "Nombre demasiado largo.";

  const email = (body.email ?? "").trim().toLowerCase();
  if (!email) errors.email = "El correo es obligatorio.";
  else if (!emailOk(email)) errors.email = "Correo no válido.";

  const telefono = (body.telefono ?? "").trim();
  if (!telefono) errors.telefono = "El teléfono es obligatorio.";
  else if (telefono.replace(/\D/g, "").length < 8)
    errors.telefono = "Incluí un teléfono con código de área.";

  const marca = (body.marca ?? "").trim();
  if (!marca) errors.marca = "Indicá la marca del vehículo.";

  const modelo = (body.modelo ?? "").trim();
  if (!modelo) errors.modelo = "Indicá el modelo.";

  const anio = (body.anio ?? "").trim();
  if (anio && !/^\d{4}$/.test(anio))
    errors.anio = "Usá un año de 4 dígitos o dejalo vacío.";

  const mensaje = (body.mensaje ?? "").trim();
  if (mensaje.length < 10) errors.mensaje = "Describí la consulta (mín. 10 caracteres).";
  if (mensaje.length > 4000) errors.mensaje = "Mensaje demasiado largo.";

  if (!body.privacidad) errors.privacidad = "Debés aceptar la política de privacidad.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
