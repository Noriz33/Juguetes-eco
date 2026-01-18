/* =========================================================
   i18n.js
   Diccionario simple para alternar entre Español e Inglés.
   ========================================================= */

const DICT = {
  es: {
    brand: "Juguetes para todos",
    subtitle: "Darle una segunda vida a los juguetes",
    nav_home: "Inicio",
    nav_family: "Centro Familiar",
    nav_catalog: "Catálogo",
    nav_profile: "Perfil",
    nav_impact: "Impacto",
    hero_title: "Un ecosistema circular para que cada juguete tenga una segunda historia",
    hero_lead: "Creamos una comunidad sustentable para la próxima generación: segura, divertida y responsable.",
    impact_toys: "Juguetes reutilizados",
    impact_plastic: "Plástico desviado (kg)",
    impact_co2: "CO₂ ahorrado (kg)",
    goal_2028: "Objetivo 2028: llegar a 500,000 hogares y evitar que 2,000,000 de juguetes terminen en vertederos.",
    family_title: "Centro Familiar",
    family_lead: "Crea o únete a una familia con un código de 5 dígitos. Los padres verifican y aprueban las acciones.",
    family_role_title: "¿Eres padre/madre o niño/a?",
    role_parent: "Padre/Madre (Administrador)",
    role_child: "Niño/a (Protegido)",
    family_join_title: "Crear o unirse a una familia",
    family_create: "Crear familia",
    family_join: "Unirse",
    family_hint: "El líder de familia puede expulsar miembros no autorizados. Se requiere teléfono de adulto verificado.",
    handshake_title: "Apretón de manos parental",
    handshake_desc: "Antes de finalizar cualquier intercambio o venta, el padre/madre aprueba digitalmente la acción.",
    handshake_request: "Solicitar aprobación",
    safezones_title: "Zonas seguras de intercambio",
    safezones_desc: "Usa bibliotecas y centros comunitarios como puntos oficiales de encuentro.",
    catalog_title: "Catálogo",
    catalog_lead: "Explora juguetes para donar, intercambiar o vender. Usa filtros para encontrar lo que necesitas.",
    filter_type: "Tipo:",
    filter_all: "Todos",
    filter_donate: "Donar",
    filter_swap: "Intercambiar",
    filter_sell: "Vender",
    filter_condition: "Condición:",
    cond_perfect: "Perfecto",
    cond_good: "Bueno",
    cond_love: "Necesita amor",
    filter_apply: "Aplicar filtros",
    profile_title: "Perfil y logros",
    profile_lead: "Gana insignias por donar, intercambiar y vender. Sube de nivel para desbloquear beneficios.",
    profile_level: "Nivel: Confiable",
    leaderboard_title: "Tabla de líderes",
    lb_user: "Usuario",
    lb_donations: "Donaciones",
    lb_swaps: "Intercambios",
    lb_sales: "Ventas",
    impact_title: "Panel de impacto",
    impact_lead: "Transparencia en tiempo real: juguetes reutilizados, plástico desviado y CO₂ ahorrado.",
    footer_rights: "Comunidad sustentable",
    footer_note: "Modelo Freemium: funciones básicas gratuitas. Boosts y Buzz parental opcionales."
  },
  en: {
    brand: "Toys for All",
    subtitle: "Giving toys a second life",
    nav_home: "Home",
    nav_family: "Family Hub",
    nav_catalog: "Catalog",
    nav_profile: "Profile",
    nav_impact: "Impact",
    hero_title: "A circular ecosystem where every toy gets a second story",
    hero_lead: "We build a sustainable community for the next generation—safe, fun, and responsible.",
    impact_toys: "Reused toys",
    impact_plastic: "Plastic diverted (kg)",
    impact_co2: "CO₂ saved (kg)",
    goal_2028: "Goal 2028: reach 500,000 households and prevent 2,000,000 toys from ending up in landfills.",
    family_title: "Family Hub",
    family_lead: "Create or join a family with a 5-digit code. Parents verify and approve actions.",
    family_role_title: "Are you a parent or a child?",
    role_parent: "Parent (Admin)",
    role_child: "Child (Protected)",
    family_join_title: "Create or join a family",
    family_create: "Create family",
    family_join: "Join",
    family_hint: "Family leader can remove unauthorized members. Verified adult phone required.",
    handshake_title: "Parental Handshake",
    handshake_desc: "Before finalizing any swap or sale, the parent approves the action digitally.",
    handshake_request: "Request approval",
    safezones_title: "Safe swap zones",
    safezones_desc: "Use libraries and community centers as official meeting points.",
    catalog_title: "Catalog",
    catalog_lead: "Browse toys to donate, swap, or sell. Use filters to find what you need.",
    filter_type: "Type:",
    filter_all: "All",
    filter_donate: "Donate",
    filter_swap: "Swap",
    filter_sell: "Sell",
    filter_condition: "Condition:",
    cond_perfect: "Perfect",
    cond_good: "Good",
    cond_love: "Needs love",
    filter_apply: "Apply filters",
    profile_title: "Profile & achievements",
    profile_lead: "Earn badges for donating, swapping, and selling. Level up to unlock benefits.",
    profile_level: "Level: Trusted",
    leaderboard_title: "Leaderboard",
    lb_user: "User",
    lb_donations: "Donations",
    lb_swaps: "Swaps",
    lb_sales: "Sales",
    impact_title: "Impact dashboard",
    impact_lead: "Real-time transparency: reused toys, plastic diverted, and CO₂ saved.",
    footer_rights: "Sustainable community",
    footer_note: "Freemium model: core features free. Optional Boosts and Parental Buzz."
  }
};

/* Aplica el diccionario al DOM según el atributo data-i18n */
function applyI18n(lang = "es") {
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("data-lang", lang);

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const text = DICT[lang][key];
    if (text) el.textContent = text;
  });

  // Placeholder del input de código familiar
  const codeInput = document.getElementById("familyCodeInput");
  if (codeInput) {
    codeInput.placeholder = lang === "es" ? "Código (5 dígitos)" : "Code (5 digits)";
  }
}

/* Listeners para los botones de idioma */
document.addEventListener("DOMContentLoaded", () => {
  applyI18n("es");
  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    btn.addEventListener("click", () => applyI18n(btn.getAttribute("data-lang-btn")));
  });
});
