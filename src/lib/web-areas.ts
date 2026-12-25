export const webAreas = {
  veneto: 'Veneto',
  vicenza: 'Vicenza',
  treviso: 'Treviso',
  venezia: 'Venezia',
  verona: 'Verona',
  milano: 'Milano',
} as const;

export type WebArea = keyof typeof webAreas;
export const areaSlugs = Object.keys(webAreas) as WebArea[];
export const areaPath = (slug: WebArea) => `/siti-web/${slug}`;
export const areasLastModified = '2026-12-25T16:58:00.000Z';
