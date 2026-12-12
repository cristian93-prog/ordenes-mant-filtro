// Carga los JSON de datos. En GitHub Pages se leen del mismo sitio; en otros alojamientos (p. ej. Cloudflare Pages)
// se leen directamente del repositorio. Si un origen falla, se prueba el siguiente.
const REPO_DATOS = 'cristian93-prog/ordenes-mant-filtro';
const ORIGENES_DATOS = [
  ...(/(\.github\.io|localhost|127\.0\.0\.1)$/.test(location.hostname) ? [''] : []),
  `https://raw.githubusercontent.com/${REPO_DATOS}/main/`,
  `https://cdn.jsdelivr.net/gh/${REPO_DATOS}@main/`,
];

async function cargarDatos(ruta) {
  let ultimoError = null;
  for (const origen of ORIGENES_DATOS) {
    try {
      const res = await fetch(`${origen}${ruta}`, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status} en ${origen}${ruta}`);
      return await res.json();
    } catch (err) {
      ultimoError = err;
    }
  }
  throw ultimoError;
}
