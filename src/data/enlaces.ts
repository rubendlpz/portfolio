// Atributos para los enlaces que salen del sitio: se abren en otra pestaña
export const externo = { target: '_blank', rel: 'noopener noreferrer' } as const;
// Solo las direcciones completas salen del sitio; las anclas y páginas propias no
export const siEsExterno = (href: string) => (href.startsWith('http') ? externo : {});
