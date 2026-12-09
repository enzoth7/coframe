import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_OCCASION, FIT_MIN, OCCASIONS, occasionFit, parseOccasion } from "../lib/occasions.js";
import { defaultMatrices } from "../lib/matrices.js";
import { buildLab, loadSponsorFile } from "../lib/sponsor-lab.js";

const matrices = defaultMatrices();
const brand = (overrides = {}) => ({ category: "Bebidas", subcategory: "Vinos y bodegas", nse: "Medio-Alto", culturalCode: "Aspiracional Silencioso", ages: ["25–34", "35–44"], ...overrides });

test("la ocasión se lee de la URL y lo que no existe toma el valor por defecto", () => {
  assert.deepEqual(parseOccasion({}), DEFAULT_OCCASION);
  assert.equal(parseOccasion({ ocasion: "video", nivel: "inventado" }).ocasion, "video");
  assert.equal(parseOccasion({ ocasion: "video", nivel: "inventado" }).nivel, DEFAULT_OCCASION.nivel);
});

test("un rubro que desentona queda por debajo de 60 aunque lo demás dé perfecto", () => {
  const gym = occasionFit(brand({ category: "Salud", subcategory: "Gimnasios y fitness" }), DEFAULT_OCCASION, matrices);
  const wine = occasionFit(brand(), DEFAULT_OCCASION, matrices);
  assert.ok(gym.score < 60, `gimnasio: ${gym.score}`);
  assert.equal(wine.score, 100);
});

test("estar por debajo del público buscado resta más que estar por encima", () => {
  const below = occasionFit(brand({ nse: "Medio-Bajo" }), DEFAULT_OCCASION, matrices).score;
  const above = occasionFit(brand({ nse: "Élite" }), DEFAULT_OCCASION, matrices).score;
  assert.ok(above > below);
});

test("la misma marca cambia de encaje según la ocasión", () => {
  const family = occasionFit(brand(), { ...DEFAULT_OCCASION, ocasion: "family" }, matrices).score;
  assert.ok(family < FIT_MIN);
  assert.ok(OCCASIONS.length >= 6);
});

test("el grupo ideal deja afuera a las marcas que no encajan y las sugerencias no compiten", () => {
  const file = loadSponsorFile();
  const base = { website: "", city: "Paysandú", countryCode: "UY", logo: null, archetype: "Cuidador", motives: ["Familia"], ages: ["25–34", "35–44"], client: "B2C", scope: "Local", nse: "Medio-Alto", source: "bd_v3", culturalCode: "Aspiracional Silencioso" };
  const brands = [
    { ...base, id: "A", name: "A", category: "Bebidas", subcategory: "Vinos y bodegas" },
    { ...base, id: "B", name: "B", category: "Alimentos", subcategory: "Restaurantes" },
    { ...base, id: "C", name: "C", category: "Hogar", subcategory: "Decoración" },
    { ...base, id: "D", name: "D", category: "Salud", subcategory: "Gimnasios y fitness" },
    { ...base, id: "E", name: "E", category: "Moda", subcategory: "Indumentaria" },
    { ...base, id: "F", name: "F", category: "Bebidas", subcategory: "Vinos y bodegas" },
  ];
  const lab = buildLab({ brands, file, selectedIds: ["A", "B", "C", "D"] });
  assert.deepEqual(lab.ideal.excluded, ["D"]);
  assert.ok(!lab.ideal.ideal.members.includes("D"));
  const ids = lab.suggestions.map((item) => item.id);
  assert.ok(ids.includes("E"));
  assert.ok(!ids.includes("F"), "F compite con A");
});
