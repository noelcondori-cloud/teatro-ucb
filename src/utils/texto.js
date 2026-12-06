/** Convierte un texto en un identificador apto para URL: "Casa de muñecas" → "casa-de-munecas". */
export function slugify(texto = '') {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Normaliza para búsquedas sin tildes ni mayúsculas. */
export function normalizar(texto = '') {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

export function capitalizar(texto = '') {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function primerNombre(nombreCompleto = '') {
  return nombreCompleto.trim().split(/\s+/)[0] ?? '';
}

export const formatearBs = (monto) => `Bs ${monto.toLocaleString('es-BO')}`;

/**
 * Ruta a un archivo de /public respetando la subcarpeta de publicación
 * (GitHub Pages publica en /nombre-del-repo/). Las URL completas (https://…)
 * se devuelven sin cambios.
 *   rutaPublica('/media/hamlet-poster.jpg') → '/teatro-ucb/media/hamlet-poster.jpg'
 */
export function rutaPublica(ruta) {
  if (!ruta || !ruta.startsWith('/') || ruta.startsWith('//')) return ruta;
  return `${import.meta.env.BASE_URL}${ruta.slice(1)}`;
}

/**
 * Versiones livianas de las imágenes incluidas en /public/media (WebP y tamaño
 * reducido). Para imágenes subidas por el admin (Supabase Storage) devuelve null
 * y se usa la imagen original.
 *   variantesMedia('/media/hamlet-poster.jpg') → { webp, webpSm, jpgSm }
 */
export function variantesMedia(url) {
  const coincide = url?.match(/^(.*\/media\/[a-z0-9-]+)-(poster|banner)\.jpg$/);
  if (!coincide) return null;
  const [, base, tipo] = coincide;
  return {
    webp: `${base}-${tipo}.webp`,
    webpSm: `${base}-${tipo}-sm.webp`,
    jpgSm: tipo === 'poster' ? `${base}-poster-sm.jpg` : null,
  };
}
