import type { StaticImageData } from 'next/image';
import founderSmall from './shots/hussein-580.webp';
import founderLarge from './shots/hussein-940.webp';
import gsSmall from './shots/gs-costruzioni-720.webp';
import gsLarge from './shots/gs-costruzioni-1200.webp';
import gsPhone from './shots/gs-costruzioni-phone.webp';
import infissiSmall from './shots/a-infissi-720.webp';
import infissiLarge from './shots/a-infissi-1200.webp';
import infissiPhone from './shots/a-infissi-phone.webp';
import novametrisSmall from './shots/novametris-720.webp';
import novametrisLarge from './shots/novametris-1200.webp';
import novametrisPhone from './shots/novametris-phone.webp';
import miniCarSmall from './shots/minicar-720.webp';
import miniCarLarge from './shots/minicar-1200.webp';
import miniCarPhone from './shots/minicar-phone.webp';
import olioSmall from './shots/olio-di-valeria-720.webp';
import olioLarge from './shots/olio-di-valeria-1200.webp';
import olioPhone from './shots/olio-di-valeria-phone.webp';

/**
 * The landings' pictures, made ahead of time: on demand, the image optimiser
 * took 3–7 seconds for the first visitor at each screen size. The desktop
 * previews hold only the part the page scrolls through (1200 × 1740); taller
 * or shorter ones need new `pan` distances in web-landing.module.css.
 */
export type Picture = { small?: StaticImageData; large: StaticImageData };
export type Shots = { desktop: Picture; mobile: Picture };

export const FOUNDER: Picture = { small: founderSmall, large: founderLarge };
export const GS: Shots = { desktop: { small: gsSmall, large: gsLarge }, mobile: { large: gsPhone } };
export const INFISSI: Shots = { desktop: { small: infissiSmall, large: infissiLarge }, mobile: { large: infissiPhone } };
export const NOVAMETRIS: Shots = { desktop: { small: novametrisSmall, large: novametrisLarge }, mobile: { large: novametrisPhone } };
export const MINICAR: Shots = { desktop: { small: miniCarSmall, large: miniCarLarge }, mobile: { large: miniCarPhone } };
export const OLIO: Shots = { desktop: { small: olioSmall, large: olioLarge }, mobile: { large: olioPhone } };
