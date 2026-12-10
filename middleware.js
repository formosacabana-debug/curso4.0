// Vercel Edge Middleware: cierre del evento en el servidor.
// Hasta el cierre sirve la app normalmente. Después, para cualquier ruta
// (incluida /index.html) solo entrega la página de agradecimiento,
// así el HTML de la calculadora ya no se puede abrir ni descargar.
import { next } from '@vercel/edge';

const CIERRE = new Date('2026-12-17T23:59:00-04:00').getTime(); // 23:59 hora de Bolivia (jueves 17/12)
const INSTAGRAM = 'https://www.instagram.com/cabana.formosa/';

export const config = { matcher: '/:path*' };

const PAGINA = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Gracias por participar | Ovinocultura 4.0</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;
       background:#0B2545;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1e293b}
  .card{background:#fff;border-radius:24px;max-width:380px;width:100%;overflow:hidden;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.4)}
  .top{background:#0B2545;padding:24px 20px 16px;border-bottom:6px solid #2E9E4F}
  .top small{color:#2E9E4F;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:12px}
  .top div{font-size:40px;margin-top:8px}
  .body{padding:24px}
  h1{margin:0 0 12px;font-size:22px;line-height:1.2;color:#0B2545}
  p{margin:0 0 12px;font-size:14px;color:#475569;line-height:1.5}
  .aviso{background:#fffbeb;color:#92400e;font-weight:600;border-radius:8px;padding:8px 12px}
  a{display:block;background:#2E9E4F;color:#fff;font-weight:700;text-decoration:none;border-radius:12px;padding:14px 16px;margin-top:16px}
</style>
</head>
<body>
  <div class="card">
    <div class="top"><small>Ovinocultura 4.0 · Cabaña Formosa</small><div>🐑</div></div>
    <div class="body">
      <h1>¡Muchas gracias por participar!</h1>
      <p>Gracias por ser parte del curso <b>Ovinocultura 4.0</b>, organizado por <b>Cabaña Formosa</b>.</p>
      <p class="aviso">El evento finalizó y la calculadora ya no está disponible.</p>
      <p>Te invitamos a seguir nuestra página de Instagram para no perderte las novedades.</p>
      <a href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer">📸 Seguir @cabana.formosa en Instagram</a>
    </div>
  </div>
</body>
</html>`;

export default function middleware() {
  if (Date.now() < CIERRE) {
    return next();
  }
  return new Response(PAGINA, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex'
    }
  });
}
