/**
 * Configuración global del landing (OCI).
 * Cuando Codito exponga la API, asigna apiBaseUrl (sin barra final).
 */
window.SITE = {
  whatsappDigits: "50700000000",
  instagram: "https://www.instagram.com/detailingservicesve/",
  instagramHandle: "detailingservicesve",
  phoneDisplay: "+507 0000-0000",
  address: "Panamá",
  hours: "Lun–Sáb — consultar horario",
  brand: "Detailing Services VE",
  /** Ejemplo: "https://api.detailingservicesve.com" — vacío = solo fallback WhatsApp */
  apiBaseUrl: "",
  /** Portal cliente en Codito (CTA opcional en gracias) */
  portalUrl: "https://clientes.detailingservicesve.com",
  /** Tracking de origen en payloads a la API */
  source: "landing_oci",
};

window.waUrl = function (message) {
  const t = encodeURIComponent(message || "Hola, quiero información sobre detailing.");
  return "https://wa.me/" + window.SITE.whatsappDigits + "?text=" + t;
};

window.apiEndpoints = function () {
  const base = (window.SITE.apiBaseUrl || "").replace(/\/$/, "");
  return {
    book: base ? base + "/api/public/book-service" : "",
    quote: base ? base + "/api/public/request-quote" : "",
  };
};
