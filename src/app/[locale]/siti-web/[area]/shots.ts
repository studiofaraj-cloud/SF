import type { Picture } from '@/components/site/web-landing/shots';
import infissiSmall from './shots/a-infissi-720.webp';
import infissiLarge from './shots/a-infissi-1440.webp';
import novametrisSmall from './shots/novametris-720.webp';
import novametrisLarge from './shots/novametris-1440.webp';
import olioSmall from './shots/olio-di-valeria-720.webp';
import olioLarge from './shots/olio-di-valeria-1440.webp';
import gsSmall from './shots/gs-costruzioni-720.webp';
import gsLarge from './shots/gs-costruzioni-1440.webp';
import miniCarSmall from './shots/minicar-720.webp';
import miniCarLarge from './shots/minicar-1440.webp';
import napoliSmall from './shots/bella-napoli-720.webp';
import napoliLarge from './shots/bella-napoli-1440.webp';
import hotelSmall from './shots/palazzo-aurelia-720.webp';
import hotelLarge from './shots/palazzo-aurelia-1024.webp';
import fashionSmall from './shots/velora-720.webp';
import fashionLarge from './shots/velora-1024.webp';

/**
 * Whole pages, made ahead of time: the previews scroll to the bottom on hover
 * and open full size, so they cannot share the cropped web-landing ones.
 */
export const infissi: Picture = { small: infissiSmall, large: infissiLarge };
export const novametris: Picture = { small: novametrisSmall, large: novametrisLarge };
export const olio: Picture = { small: olioSmall, large: olioLarge };
export const gs: Picture = { small: gsSmall, large: gsLarge };
export const miniCar: Picture = { small: miniCarSmall, large: miniCarLarge };
export const napoli: Picture = { small: napoliSmall, large: napoliLarge };
export const hotel: Picture = { small: hotelSmall, large: hotelLarge };
export const fashion: Picture = { small: fashionSmall, large: fashionLarge };
