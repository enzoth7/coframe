// Subrubros: lista cerrada, cada uno dentro de un solo rubro. Es lo que define la competencia directa:
// dos marcas del mismo rubro pueden convivir, pero si comparten subrubro compiten de frente.

const sub = (category, value, help) => ({ category, value, help });

export const SUBCATEGORIES = [
  sub("Alimentos", "Comida rápida", "Hamburguesas, pizzas, sándwiches y cadenas de comida al paso."),
  sub("Alimentos", "Restaurantes", "Restaurantes y casas de comida para sentarse a comer."),
  sub("Alimentos", "Cafeterías", "Cafés, meriendas y cafeterías de especialidad."),
  sub("Alimentos", "Panaderías y confiterías", "Pan, bizcochos, tortas y confitería."),
  sub("Alimentos", "Pastas y rotisería", "Pastas frescas, comida preparada y postres para llevar."),
  sub("Alimentos", "Almacén y gourmet", "Quesos, fiambres, picadas y productos gourmet."),
  sub("Alimentos", "Golosinas y snacks", "Golosinas, galletas, snacks y frutos secos."),
  sub("Alimentos", "Lácteos y helados", "Leche, quesos industriales, yogures y helados."),
  sub("Alimentos", "Alimentos envasados", "Grandes marcas de alimentos de supermercado."),
  sub("Alimentos", "Distribución de alimentos", "Mayoristas y distribuidoras de alimentos."),
  sub("Automotriz", "Fabricantes de autos", "Marcas que fabrican vehículos."),
  sub("Automotriz", "Automotoras y concesionarias", "Venta, permuta y financiación de autos nuevos y usados."),
  sub("Automotriz", "Motos", "Venta e importación de motos."),
  sub("Automotriz", "Combustibles", "Estaciones de servicio y petroleras."),
  sub("Bebidas", "Bares y cervecerías", "Bares, pubs y cervecerías para salir."),
  sub("Bebidas", "Cerveza artesanal", "Cervecerías artesanales que elaboran su propia cerveza."),
  sub("Bebidas", "Cerveza industrial", "Grandes marcas de cerveza."),
  sub("Bebidas", "Destilados", "Gin, whisky y otras bebidas destiladas."),
  sub("Bebidas", "Gaseosas y aguas", "Refrescos y agua mineral."),
  sub("Bebidas", "Energizantes e isotónicas", "Bebidas energéticas y deportivas."),
  sub("Bebidas", "Yerba, café e infusiones", "Yerba mate, café y otras infusiones."),
  sub("Bebidas", "Vinos y bodegas", "Bodegas y marcas de vino."),
  sub("Educación", "Colegios", "Colegios y liceos."),
  sub("Entretenimiento", "Clubes sociales y deportivos", "Clubes con socios: golf, náutica, pesca, deporte."),
  sub("Entretenimiento", "Boliches y vida nocturna", "Discotecas y propuestas nocturnas."),
  sub("Entretenimiento", "Videojuegos y juguetes", "Consolas, videojuegos y juguetes."),
  sub("Entretenimiento", "Streaming y contenido digital", "Plataformas de video, música y redes de contenido."),
  sub("Finanzas", "Medios de pago", "Tarjetas, procesadores y billeteras de pago."),
  sub("Finanzas", "Bancos y fintech", "Bancos tradicionales y digitales."),
  sub("Hogar", "Muebles y colchones", "Muebles, colchones, sommiers y equipamiento de la casa."),
  sub("Hogar", "Decoración", "Decoración, flores, toldos y objetos para la casa."),
  sub("Moda", "Indumentaria", "Tiendas y marcas de ropa."),
  sub("Moda", "Indumentaria deportiva", "Ropa y calzado deportivo."),
  sub("Moda", "Indumentaria outdoor", "Ropa técnica para aire libre."),
  sub("Moda", "Calzado", "Marcas y tiendas de calzado."),
  sub("Moda", "Accesorios, joyería y óptica", "Carteras, joyas, lentes, sombreros y accesorios."),
  sub("Moda", "Artículos regionales y cuero", "Mates, cuero, alpaca y artesanía regional."),
  sub("Moda", "Lujo y alta moda", "Casas de lujo y alta relojería."),
  sub("Retail", "Supermercados", "Supermercados e hipermercados."),
  sub("Retail", "Grandes tiendas", "Tiendas por departamento y cadenas multirrubro."),
  sub("Retail", "Marketplaces", "Plataformas de compra online de todo tipo."),
  sub("Retail", "Minimarkets y autoservicios", "Autoservicios de barrio y minimarkets 24 horas."),
  sub("Retail", "Concept stores y multimarcas", "Tiendas que reúnen varias marcas."),
  sub("Retail", "Librerías y papelerías", "Librerías, papelerías y útiles."),
  sub("Retail", "Tiendas de mascotas", "Alimento y accesorios para mascotas."),
  sub("Retail", "Regalos personalizados", "Productos personalizados y regalos a pedido."),
  sub("Salud", "Gimnasios y fitness", "Gimnasios, boxes, pilates y entrenamiento."),
  sub("Salud", "Belleza y cosmética", "Maquillaje, perfumería y cosmética."),
  sub("Salud", "Higiene y cuidado personal", "Higiene, cuidado de la piel y cuidado oral."),
  sub("Salud", "Mutualistas y clínicas", "Atención médica."),
  sub("Salud", "Bienestar digital", "Apps de meditación y bienestar."),
  sub("Servicios", "Delivery y apps de pedidos", "Aplicaciones de pedidos y envíos a domicilio."),
  sub("Servicios", "Arquitectura y diseño", "Estudios de arquitectura y diseño."),
  sub("Servicios", "Barberías y peluquerías", "Barberías, peluquerías y academias del rubro."),
  sub("Servicios", "Venta de entradas", "Ticketing para eventos."),
  sub("Servicios", "Productoras y medios", "Productoras audiovisuales y medios."),
  sub("Servicios", "Logística y envíos", "Paquetería y logística."),
  sub("Tecnología", "Electrónica", "Electrónica, electrodomésticos y hardware."),
  sub("Tecnología", "Software y servicios digitales", "Software, nube, plataformas e inteligencia artificial."),
  sub("Telecomunicaciones", "Telefonía e internet", "Operadores de telefonía e internet."),
  sub("Transporte", "Transporte de pasajeros", "Ómnibus y transporte de larga distancia."),
  sub("Transporte", "Movilidad por app", "Viajes pedidos por aplicación."),
  sub("Transporte", "Aerolíneas y aeronáutica", "Aerolíneas y fabricantes de aviones."),
  sub("Turismo", "Agencias de viaje", "Agencias y plataformas para armar viajes."),
  sub("Turismo", "Hotelería y alojamiento", "Hoteles y plataformas de alojamiento."),
  sub("Turismo", "Turismo aventura", "Tours, raids y alquiler de campers."),
  sub("Otro", "Otro", "No encaja en ningún subrubro de la lista."),
];

export const SUBCATEGORY_NAMES = SUBCATEGORIES.map((item) => item.value);
export const subcategoryCategory = Object.fromEntries(SUBCATEGORIES.map((item) => [item.value, item.category]));

// Traducción de los subrubros escritos a mano (rubro|texto viejo → subrubro nuevo).
const OLD = {
  "Alimentos|Fast food": "Comida rápida", "Alimentos|Restauración rápida": "Comida rápida", "Alimentos|Restaurantes": "Restaurantes",
  "Alimentos|Snacks": "Golosinas y snacks", "Alimentos|Galletas": "Golosinas y snacks", "Alimentos|Alimentos y golosinas": "Golosinas y snacks",
  "Alimentos|Cafeterías": "Cafeterías", "Alimentos|Alfajores y cafetería": "Cafeterías", "Alimentos|Supermercado": "Supermercados",
  "Alimentos|Panadería / Bizcochería": "Panaderías y confiterías", "Alimentos|Tecnología alimentaria": "Alimentos envasados",
  "Alimentos|Alimentos y nutrición": "Alimentos envasados", "Alimentos|Alimentos y bebidas": "Alimentos envasados",
  "Alimentos|Lacteos": "Lácteos y helados", "Alimentos|Helados": "Lácteos y helados",
  "Alimentos|Fábrica de pastas, rotisería y postres": "Pastas y rotisería", "Alimentos|Distribuidora": "Distribución de alimentos",
  "Automotriz|Automóviles": "Automotoras y concesionarias", "Automotriz|Vehículos eléctricos": "Fabricantes de autos", "Automotriz|Movilidad": "Fabricantes de autos",
  "Automotriz|Motos": "Motos", "Automotriz|Marketplace automotor": "Automotoras y concesionarias", "Automotriz|Energía": "Combustibles",
  "Bebidas|Bar & Pub": "Bares y cervecerías", "Bebidas|Cerveza": "Cerveza industrial", "Bebidas|Bebidas sin alcohol": "Gaseosas y aguas",
  "Bebidas|Agua / Refrescos": "Gaseosas y aguas", "Bebidas|Bebidas energéticas": "Energizantes e isotónicas", "Bebidas|Bebidas deportivas": "Energizantes e isotónicas",
  "Bebidas|Alcohol / Bebidas alcohólicas": "Destilados", "Bebidas|Infusiones (yerba / café)": "Yerba, café e infusiones", "Bebidas|Café": "Yerba, café e infusiones",
  "Bebidas|Cerveza artesanal, maltería y destilería": "Cerveza artesanal", "Bebidas|Cafeterías": "Cafeterías",
  "Educación|Colegios / Instituciones educativas": "Colegios",
  "Entretenimiento|Club (Social / Deportivo)": "Clubes sociales y deportivos", "Entretenimiento|Videojuegos": "Videojuegos y juguetes",
  "Entretenimiento|Juguetes": "Videojuegos y juguetes", "Entretenimiento|Discoteca / Club nocturno": "Boliches y vida nocturna",
  "Entretenimiento|Video y creadores": "Streaming y contenido digital", "Entretenimiento|Streaming": "Streaming y contenido digital",
  "Entretenimiento|Plataforma social": "Streaming y contenido digital", "Entretenimiento|Medios y experiencias": "Streaming y contenido digital",
  "Entretenimiento|Cine y televisión": "Streaming y contenido digital", "Entretenimiento|Audio y streaming": "Streaming y contenido digital",
  "Finanzas|Pagos": "Medios de pago", "Finanzas|Servicios financieros": "Medios de pago", "Finanzas|Pagos globales": "Medios de pago",
  "Finanzas|Pagos digitales": "Medios de pago", "Finanzas|Finanzas digitales": "Bancos y fintech", "Finanzas|Bancos": "Bancos y fintech", "Finanzas|Banca digital": "Bancos y fintech",
  "Hogar|Muebles": "Muebles y colchones", "Hogar|Muebles, colchones y sommiers": "Muebles y colchones", "Hogar|Muebles y hogar": "Muebles y colchones", "Hogar|Decoración": "Decoración",
  "Moda|Ropa": "Indumentaria", "Moda|Indumentaria": "Indumentaria", "Moda|Indumentaria deportiva": "Indumentaria deportiva", "Moda|Indumentaria outdoor": "Indumentaria outdoor",
  "Moda|Lujo": "Lujo y alta moda", "Moda|Relojería de lujo": "Lujo y alta moda", "Moda|Accesorios": "Accesorios, joyería y óptica",
  "Moda|Mates, cuero, alpaca y personalización": "Artículos regionales y cuero",
  "Retail|Comercio minorista": "Grandes tiendas", "Retail|Supermercado": "Supermercados", "Retail|Pet Shop": "Tiendas de mascotas",
  "Retail|Marketplace general": "Marketplaces", "Retail|Marketplace": "Marketplaces", "Retail|Comercio y tecnología": "Marketplaces",
  "Retail|Librería / Papelería": "Librerías y papelerías", "Retail|Convenience / Minimarket (24 hs)": "Minimarkets y autoservicios",
  "Retail|Concept Store / Multimarcas": "Concept stores y multimarcas", "Retail|Accesorios": "Regalos personalizados",
  "Salud|Gimnasios": "Gimnasios y fitness", "Salud|Bienestar corporativo": "Gimnasios y fitness", "Salud|Higiene oral": "Higiene y cuidado personal",
  "Salud|Cuidado personal": "Higiene y cuidado personal", "Salud|Salud y cuidado personal": "Higiene y cuidado personal",
  "Salud|Cosmética": "Belleza y cosmética", "Salud|Belleza y cuidado personal": "Belleza y cosmética", "Salud|Belleza": "Belleza y cosmética",
  "Salud|Bienestar digital": "Bienestar digital", "Salud|Mutualista": "Mutualistas y clínicas",
  "Servicios|Entrega digital": "Delivery y apps de pedidos", "Servicios|Consultoría": "Arquitectura y diseño", "Servicios|Software": "Venta de entradas",
  "Servicios|Productora audiovisual": "Productoras y medios", "Servicios|Logística": "Logística y envíos", "Servicios|Gimnasios": "Gimnasios y fitness",
  "Servicios|Decoración": "Decoración", "Servicios|Barbería / Peluquería": "Barberías y peluquerías",
  "Tecnología|Electrónica": "Electrónica", "Tecnología|Electrónica y servicios": "Electrónica", "Tecnología|Tecnología para la salud": "Electrónica",
  "Tecnología|Semiconductores": "Electrónica",
  "Telecomunicaciones|Operador (telefonía/internet)": "Telefonía e internet",
  "Transporte|Transporte de larga distancia": "Transporte de pasajeros", "Transporte|Movilidad digital": "Movilidad por app",
  "Transporte|Aeronáutica": "Aerolíneas y aeronáutica", "Transporte|Aerolínea": "Aerolíneas y aeronáutica",
  "Turismo|Agencias de Viaje": "Agencias de viaje", "Turismo|Viajes digitales": "Agencias de viaje", "Turismo|Reservas digitales": "Hotelería y alojamiento",
  "Turismo|Hoteles": "Hotelería y alojamiento", "Turismo|Alojamiento digital": "Hotelería y alojamiento", "Turismo|Tours/Aventura": "Turismo aventura",
  "Turismo|Alquiler de campers / vehículos": "Turismo aventura",
};

// Casos puntuales donde el texto viejo no alcanzaba para decidir.
const BY_BRAND = {
  "Porsche": "Fabricantes de autos", "Audi": "Fabricantes de autos", "Peugeot": "Fabricantes de autos", "Chevrolet": "Fabricantes de autos",
  "Toyota": "Fabricantes de autos", "BMW": "Fabricantes de autos", "Mercedes-Benz": "Fabricantes de autos", "Volkswagen": "Fabricantes de autos", "Ford": "Fabricantes de autos",
  "Jack Beer": "Cerveza artesanal", "Cheese House": "Almacén y gourmet",
  "Nike": "Indumentaria deportiva", "Adidas Uruguay": "Indumentaria deportiva",
  "Crocs": "Calzado", "Skechers": "Calzado", "Havaianas": "Calzado", "Rebaño Rosa": "Accesorios, joyería y óptica",
  "Rolex": "Lujo y alta moda",
};

// Devuelve el subrubro unificado o null si no hay traducción conocida.
export function toSubcategory(value, category, name) {
  if (SUBCATEGORY_NAMES.includes(value)) return value;
  if (BY_BRAND[name]) return BY_BRAND[name];
  if (category && category !== "Tecnología" && OLD[`${category}|${value}`]) return OLD[`${category}|${value}`];
  if (category === "Tecnología") return OLD[`${category}|${value}`] || "Software y servicios digitales";
  return null;
}

// Subrubros distintos que pelean por el mismo consumo. Dos marcas de un mismo grupo no comparten
// subrubro, pero en un evento compiten casi de frente (por ejemplo una cervecería artesanal y un bar
// que vende su propia cerveza). Un subrubro puede estar en más de un grupo.
export const RIVAL_GROUPS = [
  { label: "cerveza", members: ["Bares y cervecerías", "Cerveza artesanal", "Cerveza industrial"] },
  { label: "salida nocturna", members: ["Bares y cervecerías", "Boliches y vida nocturna"] },
  { label: "bebidas sin alcohol", members: ["Gaseosas y aguas", "Energizantes e isotónicas"] },
  { label: "comer afuera", members: ["Comida rápida", "Restaurantes"] },
  { label: "café y merienda", members: ["Cafeterías", "Panaderías y confiterías"] },
  { label: "productos de góndola", members: ["Golosinas y snacks", "Alimentos envasados"] },
  { label: "ropa", members: ["Indumentaria", "Indumentaria deportiva", "Indumentaria outdoor"] },
  { label: "compras del día a día", members: ["Supermercados", "Minimarkets y autoservicios"] },
  { label: "compras generales", members: ["Grandes tiendas", "Marketplaces"] },
  { label: "servicios financieros", members: ["Medios de pago", "Bancos y fintech"] },
  { label: "cuidado personal", members: ["Belleza y cosmética", "Higiene y cuidado personal"] },
  { label: "mates y regalos regionales", members: ["Artículos regionales y cuero", "Regalos personalizados"] },
];

const plain = (value = "") => String(value).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

// "direct" si comparten subrubro, "close" si sus subrubros están en un mismo grupo rival, null si no compiten.
export function competitionLevel(first, second) {
  if (!first || !second || first === "Otro" || second === "Otro") return null;
  if (plain(first) === plain(second)) return "direct";
  return rivalGroup(first, second) ? "close" : null;
}

// Nombre del grupo rival que comparten dos subrubros distintos, o null.
export function rivalGroup(first, second) {
  const has = (members, value) => members.some((item) => plain(item) === plain(value));
  return RIVAL_GROUPS.find(({ members }) => has(members, first) && has(members, second))?.label || null;
}
