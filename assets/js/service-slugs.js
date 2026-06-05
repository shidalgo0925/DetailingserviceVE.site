/**
 * Mapa slug → etiqueta y flujo (debe coincidir con index.html SERVICIOS).
 * flow: "book" = reserva directa | "quote" = solicitar evaluación / cotización
 */
window.SERVICE_SLUG_MAP = {
  "basic-polish": { label: "Basic Polish", flow: "quote" },
  "pulimiento-basico-de-pintura": { label: "Pulimiento básico de pintura", flow: "quote" },
  "full-pack-polish-coating-1-ano": { label: "Full Pack Polish & Coating 1 año", flow: "quote" },
  "full-pack-polish-coating-3-anos": { label: "Full Pack Polish & Coating 3 años", flow: "quote" },
  "full-pack-polish-coating-5-anos": { label: "Full Pack Polish & Coating 5 años", flow: "quote" },
  "premium-pack": { label: "Premium Pack", flow: "quote" },
  "coating-en-cristales": { label: "Coating en cristales", flow: "book" },
  "coating-en-cuero": { label: "Coating en cuero", flow: "book" },
  "coating-en-lamparas": { label: "Coating en lámparas", flow: "book" },
  "coating-en-molduras-externas": { label: "Coating en molduras externas", flow: "book" },
  "mantenimiento-de-ceramico": { label: "Mantenimiento de cerámico", flow: "book" },
  "limpieza-de-interiores": { label: "Limpieza de interiores", flow: "book" },
  "limpieza-de-interiores-extrema": { label: "Limpieza de interiores extrema", flow: "quote" },
  "limpieza-e-hidratacion-de-cuero": { label: "Limpieza e hidratación de cuero", flow: "book" },
  "limpieza-de-ductos-de-aire-acondicionado": { label: "Limpieza de ductos de aire acondicionado", flow: "book" },
  "lavado-de-motor": { label: "Lavado de motor", flow: "book" },
  "preparacion-autos-nuevos": { label: "Preparación autos nuevos", flow: "book" },
  "descontaminacion-de-vidrios": { label: "Descontaminación de vidrios", flow: "book" },
  "descontaminacion-de-pintura": { label: "Descontaminación de pintura", flow: "book" },
  "pulido-profesional-en-vidrios": { label: "Pulido profesional en vidrios", flow: "quote" },
  "laminas-de-control-solar": { label: "Instalación de láminas de control solar", flow: "quote" },
};

window.resolveServiceFromSlug = function (slug) {
  const s = (slug || "").trim();
  const row = window.SERVICE_SLUG_MAP[s];
  if (row) return { slug: s, label: row.label, flow: row.flow };
  return { slug: s || "general", label: "Servicio a definir", flow: "book" };
};
