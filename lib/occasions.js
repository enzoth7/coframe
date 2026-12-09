// Ocasión: para qué se juntan las marcas. La compatibilidad entre dos marcas no cambia con la ocasión,
// pero una marca puede combinar bien con las demás y aun así desentonar con lo que se quiere transmitir
// (un gimnasio en un after office de negocios, un colegio en un evento con alcohol).
// El encaje de cada marca con la ocasión se mide con cuatro cosas: si su rubro pertenece a ese tipo de
// ocasión, si le habla al nivel de público buscado, si su código cultural transmite el clima buscado y
// si comparte las edades del público.

import { lookup } from "./matrices.js";
import { CULTURAL_CODES } from "./taxonomies.js";

// Encaje del rubro: 1 = pertenece, 0.6 = puede estar, 0.25 = desentona.
const FITS = 1;
const MAYBE = 0.6;
const OFF = 0.25;

const ALCOHOL = ["Bares y cervecerías", "Cerveza artesanal", "Cerveza industrial", "Destilados", "Vinos y bodegas", "Boliches y vida nocturna"];

// `categories` pone el valor por rubro y `subcategories` lo corrige por subrubro. Lo que no figura vale MAYBE.
export const OCCASIONS = [
  {
    value: "networking",
    label: "After office / evento de negocios y emprendedores",
    help: "Encuentro de gente que trabaja o emprende: charla, bebida, comida y contactos.",
    categories: { Alimentos: FITS, Bebidas: FITS, Moda: FITS, Hogar: FITS, Finanzas: FITS, Tecnología: FITS, Automotriz: FITS, Turismo: FITS, Servicios: MAYBE, Educación: OFF },
    subcategories: {
      "Comida rápida": MAYBE, "Golosinas y snacks": MAYBE, "Alimentos envasados": MAYBE, "Lácteos y helados": MAYBE, "Distribución de alimentos": MAYBE,
      "Energizantes e isotónicas": MAYBE, "Indumentaria deportiva": MAYBE, "Indumentaria outdoor": MAYBE, "Motos": MAYBE, "Combustibles": MAYBE,
      "Turismo aventura": MAYBE, "Arquitectura y diseño": FITS, "Productoras y medios": FITS, "Concept stores y multimarcas": FITS,
      "Gimnasios y fitness": OFF, "Higiene y cuidado personal": OFF, "Tiendas de mascotas": OFF, "Minimarkets y autoservicios": OFF,
      "Librerías y papelerías": OFF, "Videojuegos y juguetes": OFF, "Colegios": OFF,
    },
  },
  {
    value: "outdoor",
    label: "Evento al aire libre / festival",
    help: "Algo masivo o semimasivo afuera: música, comida, bebida, mucho movimiento.",
    categories: { Bebidas: FITS, Entretenimiento: FITS, Telecomunicaciones: FITS, Turismo: FITS, Educación: OFF },
    subcategories: {
      "Comida rápida": FITS, "Lácteos y helados": FITS, "Golosinas y snacks": FITS, "Indumentaria deportiva": FITS, "Indumentaria outdoor": FITS,
      "Calzado": FITS, "Motos": FITS, "Lujo y alta moda": OFF, "Mutualistas y clínicas": OFF, "Colegios": OFF, "Muebles y colchones": OFF,
    },
  },
  {
    value: "gala",
    label: "Evento exclusivo / gala",
    help: "Algo cuidado y con invitación: pocos, bien elegidos, todo con nivel.",
    categories: { Finanzas: FITS, Automotriz: FITS, Turismo: FITS, Hogar: FITS, Educación: OFF, Retail: OFF },
    subcategories: {
      "Vinos y bodegas": FITS, "Destilados": FITS, "Restaurantes": FITS, "Almacén y gourmet": FITS, "Lujo y alta moda": FITS, "Accesorios, joyería y óptica": FITS,
      "Belleza y cosmética": FITS, "Concept stores y multimarcas": MAYBE,
      "Comida rápida": OFF, "Golosinas y snacks": OFF, "Energizantes e isotónicas": OFF, "Gaseosas y aguas": MAYBE, "Cerveza industrial": OFF,
      "Minimarkets y autoservicios": OFF, "Supermercados": OFF, "Tiendas de mascotas": OFF, "Gimnasios y fitness": OFF, "Higiene y cuidado personal": OFF,
      "Boliches y vida nocturna": OFF, "Videojuegos y juguetes": OFF,
    },
  },
  {
    value: "family",
    label: "Evento familiar",
    help: "Con chicos y familias: de día, sin foco en el alcohol.",
    categories: { Alimentos: FITS, Retail: FITS, Educación: FITS, Salud: FITS, Hogar: FITS, Entretenimiento: FITS },
    subcategories: Object.fromEntries([
      ...ALCOHOL.map((item) => [item, OFF]), ["Lujo y alta moda", OFF], ["Energizantes e isotónicas", MAYBE],
      ["Gaseosas y aguas", FITS], ["Calzado", FITS], ["Indumentaria", FITS], ["Indumentaria deportiva", FITS],
    ]),
  },
  {
    value: "sports",
    label: "Evento deportivo",
    help: "Carrera, torneo o jornada deportiva.",
    categories: { Salud: FITS, Telecomunicaciones: FITS, Educación: MAYBE },
    subcategories: {
      "Indumentaria deportiva": FITS, "Indumentaria outdoor": FITS, "Calzado": FITS, "Energizantes e isotónicas": FITS, "Gaseosas y aguas": FITS,
      "Gimnasios y fitness": FITS, "Clubes sociales y deportivos": FITS, "Turismo aventura": FITS, "Motos": FITS,
      "Destilados": OFF, "Vinos y bodegas": OFF, "Boliches y vida nocturna": OFF, "Lujo y alta moda": OFF, "Belleza y cosmética": OFF,
    },
  },
  {
    value: "video",
    label: "Videoclip / contenido audiovisual",
    help: "Las marcas aparecen en pantalla: tienen que verse bien y tener que ver con la estética.",
    categories: { Moda: FITS, Bebidas: FITS, Automotriz: FITS, Entretenimiento: FITS, Educación: OFF, Finanzas: OFF },
    subcategories: {
      "Belleza y cosmética": FITS, "Productoras y medios": FITS, "Barberías y peluquerías": FITS, "Decoración": FITS, "Turismo aventura": FITS,
      "Mutualistas y clínicas": OFF, "Supermercados": OFF, "Distribución de alimentos": OFF, "Logística y envíos": OFF, "Tiendas de mascotas": OFF,
      "Librerías y papelerías": OFF, "Alimentos envasados": OFF,
    },
  },
  {
    value: "ad",
    label: "Campaña publicitaria conjunta",
    help: "Una pieza o campaña firmada por varias marcas. Casi cualquier rubro puede estar: pesa más el público y el clima.",
    categories: {},
    subcategories: {},
  },
  {
    value: "product",
    label: "Producto co-marcado (colaboración)",
    help: "Un producto con las marcas juntas: una camiseta, una edición especial, un kit.",
    categories: { Moda: FITS, Bebidas: FITS, Alimentos: FITS, Hogar: FITS, Entretenimiento: MAYBE, Finanzas: OFF, Telecomunicaciones: OFF, Transporte: OFF, Educación: OFF },
    subcategories: {
      "Regalos personalizados": FITS, "Concept stores y multimarcas": FITS, "Belleza y cosmética": FITS, "Barberías y peluquerías": FITS,
      "Mutualistas y clínicas": OFF, "Logística y envíos": OFF, "Combustibles": OFF, "Distribución de alimentos": OFF, "Supermercados": OFF,
    },
  },
];

// Nivel de público al que apunta la ocasión, sobre la escala de NSE de las marcas.
const NSE_ORDER = ["Bajo", "Medio-Bajo", "Medio", "Medio-Alto", "Alto", "Élite"];

export const AUDIENCE_LEVELS = [
  { value: "any", label: "Todo público", target: null, help: "Abierto a cualquiera: no se mira el nivel." },
  { value: "medio", label: "Clase media", target: "Medio", help: "Precio accesible, sin buscar exclusividad." },
  { value: "medio-alto", label: "Clase media-alta", target: "Medio-Alto", help: "No es exclusivo, pero la entrada o el precio filtra." },
  { value: "alto", label: "Alto / exclusivo", target: "Alto", help: "Pocos y con poder adquisitivo alto." },
];

export const CLIMATES = [
  { value: "any", label: "Sin definir" },
  ...CULTURAL_CODES.map((item) => ({ value: item.value, label: item.value })),
];

export const AGE_TARGETS = [
  { value: "any", label: "Todas las edades", ranges: [] },
  { value: "18-24", label: "18 a 24", ranges: ["18–24"] },
  { value: "25-34", label: "25 a 34", ranges: ["25–34"] },
  { value: "25-44", label: "25 a 44", ranges: ["25–34", "35–44"] },
  { value: "35-54", label: "35 a 54", ranges: ["35–44", "45–54"] },
  { value: "45+", label: "45 o más", ranges: ["45–54", "55+"] },
];

// Dónde buscar marcas para sumar al grupo.
export const PLACES = [
  { value: "paysandu", label: "Paysandú" },
  { value: "montevideo", label: "Montevideo" },
  { value: "uruguay", label: "Todo Uruguay" },
  { value: "any", label: "Cualquier lugar" },
];

const FIELDS = { ocasion: OCCASIONS, nivel: AUDIENCE_LEVELS, clima: CLIMATES, edades: AGE_TARGETS, donde: PLACES };

// Polarist Club: after office de negocios y emprendedores para clase media-alta, en Paysandú.
export const DEFAULT_OCCASION = { ocasion: "networking", nivel: "medio-alto", clima: "Aspiracional Silencioso", edades: "25-44", donde: "paysandu" };

// Lee la ocasión de la URL; lo que falte o no exista toma el valor por defecto.
export function parseOccasion(params = {}, defaults = DEFAULT_OCCASION) {
  return Object.fromEntries(Object.entries(FIELDS).map(([key, list]) => {
    const value = typeof params[key] === "string" ? params[key] : null;
    return [key, list.some((item) => item.value === value) ? value : defaults[key]];
  }));
}

const plain = (value = "") => String(value).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export function inPlace(brand, place) {
  if (place === "any") return true;
  if (place === "uruguay") return brand.countryCode === "UY";
  return plain(brand.city) === place;
}

function nseFit(brandNse, target) {
  if (!target) return null;
  if (!brandNse) return 0.6;
  if (brandNse.includes("Amplio")) return 0.65;
  const gap = NSE_ORDER.indexOf(brandNse) - NSE_ORDER.indexOf(target);
  if (gap === 0) return 1;
  // Estar por debajo del público buscado resta más que estar por encima: le baja el nivel a la ocasión.
  return gap < 0 ? Math.max(0.1, 1 + gap * 0.32) : Math.max(0.5, 1 - gap * 0.15);
}

const WEIGHTS = { category: 40, nse: 25, climate: 20, ages: 15 };

// `brand` necesita category, subcategory, nse, culturalCode y ages.
export function occasionFit(brand, occasion, matrices) {
  const type = OCCASIONS.find((item) => item.value === occasion.ocasion) || OCCASIONS[0];
  const level = AUDIENCE_LEVELS.find((item) => item.value === occasion.nivel);
  const ages = AGE_TARGETS.find((item) => item.value === occasion.edades);

  const categoryValue = type.subcategories[brand.subcategory] ?? type.categories[brand.category] ?? MAYBE;
  const nseValue = nseFit(brand.nse, level?.target);
  const climateValue = occasion.clima === "any" || !brand.culturalCode
    ? null
    : brand.culturalCode === occasion.clima ? 1 : (lookup(matrices, "cultural_code", occasion.clima, brand.culturalCode) ?? 0.5);
  const agesValue = ages?.ranges.length ? ages.ranges.filter((range) => (brand.ages || []).includes(range)).length / ages.ranges.length : null;

  const factors = [
    { key: "category", label: "Rubro", value: categoryValue, note: categoryValue === FITS ? "pertenece a la ocasión" : categoryValue === OFF ? "desentona en esta ocasión" : "puede estar" },
    { key: "nse", label: "Nivel de público", value: nseValue, note: brand.nse ? `NSE ${brand.nse}` : "sin NSE cargado" },
    { key: "climate", label: "Clima", value: climateValue, note: brand.culturalCode || "sin código cultural" },
    { key: "ages", label: "Edades", value: agesValue, note: (brand.ages || []).join(", ") || "sin edades cargadas" },
  ].filter((factor) => factor.value != null);

  const total = factors.reduce((sum, factor) => sum + WEIGHTS[factor.key], 0);
  const base = factors.reduce((sum, factor) => sum + factor.value * WEIGHTS[factor.key], 0) / total;
  // Un rubro que desentona no se compensa con lo demás: el encaje queda por debajo de 60.
  const score = Math.round(Math.min(categoryValue === OFF ? 0.59 : 1, base) * 100);
  return { score, factors: factors.map((factor) => ({ ...factor, weight: WEIGHTS[factor.key] / total })) };
}

// Umbral para que una marca cuente como "encaja" en el grupo ideal y en las sugerencias.
export const FIT_MIN = 70;

export function occasionLabel(occasion) {
  return OCCASIONS.find((item) => item.value === occasion.ocasion)?.label || "";
}
