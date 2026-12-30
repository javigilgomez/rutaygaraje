export const site = {
  name: 'Ruta y Garaje',
  domain: 'rutaygaraje.es',
  url: 'https://rutaygaraje.es',
  locale: 'es_ES',
  lang: 'es',
  tagline:
    'Mantenimiento DIY, normativa DGT y equipamiento real para coche y camper en España',
  description:
    'Cuaderno de mecánica y revista de ruta: balizas V16 conectadas, arrancadores, carga de VE, neveras 12V y maletero. Criterio de taller, casos reales en España y enlaces de afiliado a Amazon.es.',
  email: 'hola@rutaygaraje.es',
  issueLabel: 'Cuaderno de taller · España',
} as const;

/** Tag de Amazon Afiliados España. */
export const amazonTag =
  import.meta.env.PUBLIC_AMAZON_TAG || 'rutaygaraje-21';

export const amazonRel = 'nofollow sponsored noopener noreferrer';
export const amazonTarget = '_blank';

export const amazonDisclosure =
  'En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.';

export function amazonSearchUrl(query: string): string {
  const params = new URLSearchParams({
    k: query,
    tag: amazonTag,
    language: 'es_ES',
  });
  return `https://www.amazon.es/s?${params.toString()}`;
}

export function amazonProductUrl(asin: string): string {
  const clean = asin.trim().toUpperCase();
  return `https://www.amazon.es/dp/${encodeURIComponent(clean)}?tag=${encodeURIComponent(amazonTag)}`;
}

export function canonicalUrl(pathname: string): string {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (path === '/') return `${site.url}/`;
  return `${site.url}${path}`;
}

export const clusters = [
  {
    slug: 'seguridad-dgt',
    href: '/seguridad-dgt/',
    code: '01',
    title: 'Seguridad DGT',
    kicker: 'Normativa al día',
    summary:
      'Baliza V16 conectada, chaleco, rueda o kit. Lo que pide el Reglamento General de Vehículos y lo que ya no vale desde el 1 de enero de 2026.',
    guideHref: '/seguridad-dgt/balizas-v16-conectadas-homologadas-dgt/',
    guideTitle: 'Balizas V16 conectadas homologadas',
  },
  {
    slug: 'mantenimiento-diy',
    href: '/mantenimiento-diy/',
    code: '02',
    title: 'Mantenimiento DIY',
    kicker: 'Taller de garaje',
    summary:
      'Arrancadores, cargadores de batería, OBD2 y compresores. Para el diésel de 15 años que duerme en la calle y para el gasolina de diario.',
    guideHref: '/mantenimiento-diy/mejores-arrancadores-bateria-coche-diesel-gasolina/',
    guideTitle: 'Arrancadores de batería gasolina y diésel',
  },
  {
    slug: 'coche-electrico',
    href: '/coche-electrico/',
    code: '03',
    title: 'Coche eléctrico',
    kicker: 'Carga real',
    summary:
      'Cargadores portátiles, cables Tipo 2 y adaptadores. Schuko de emergencia frente a wallbox: cuándo cada uno tiene sentido y cuándo no.',
    guideHref: '/coche-electrico/cargadores-portatiles-coche-electrico-schuko-tipo-2/',
    guideTitle: 'Cargadores portátiles Schuko y Tipo 2',
  },
  {
    slug: 'camper-viaje',
    href: '/camper-viaje/',
    code: '04',
    title: 'Camper y viaje',
    kicker: 'Autonomía',
    summary:
      'Neveras 12V de compresor, estaciones de energía y aislantes. Pensado para la L2H2 sin placa solar y para el coche que hace de furgo el fin de semana.',
    guideHref: '/camper-viaje/neveras-compresor-12v-camper-autonomia/',
    guideTitle: 'Neveras de compresor 12V y autonomía',
  },
  {
    slug: 'organizacion-maletero',
    href: '/organizacion-maletero/',
    code: '05',
    title: 'Organización y maletero',
    kicker: 'Carga y techo',
    summary:
      'Compresores, cofres, barras, portabicis y cadenas. Medidas de maletero, MMA y lo que de verdad cabe sin convertir el coche en un trastero.',
    guideHref: '/organizacion-maletero/mejores-compresores-aire-portatiles-coche/',
    guideTitle: 'Compresores de aire portátiles',
  },
] as const;

export const tools = [
  {
    href: '/herramientas/selector-arrancador/',
    title: 'Selector de arrancador',
    summary:
      'Combustible, cilindrada y si el coche duerme fuera. Te dice el amperaje de pico mínimo y un enlace filtrado a Amazon.es.',
  },
  {
    href: '/herramientas/checklist-itv-viaje/',
    title: 'Checklist ITV y viaje',
    summary:
      'ITV, V16, chaleco y escapada camper. Márcalo en el móvil o imprímelo limpio para la guantera.',
  },
] as const;

export const legalNav = [
  { href: '/aviso-legal/', label: 'Aviso legal' },
  { href: '/privacidad/', label: 'Privacidad' },
  { href: '/politica-afiliados/', label: 'Política de afiliados' },
  { href: '/como-analizamos/', label: 'Cómo analizamos' },
] as const;
