// Direcciones propias del sitio: respetan el prefijo "base" de astro.config.mjs
// (por ejemplo /portfolio en GitHub Pages) y no cambian nada cuando no hay prefijo.
export const ruta = (destino: string) => {
  if (!destino || /^(https?:|mailto:|#)/.test(destino)) return destino;
  return import.meta.env.BASE_URL.replace(/\/$/, '') + destino;
};

// Atributos para los enlaces que salen del sitio: se abren en otra pestaña
export const externo = { target: '_blank', rel: 'noopener noreferrer' } as const;
// Solo las direcciones completas salen del sitio; las anclas y páginas propias no
export const siEsExterno = (href: string) => (href.startsWith('http') ? externo : {});
