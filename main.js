/* =========================================================
   script.js
   Lógica básica simulada para:
   - Centro Familiar (roles, crear/unirse con código de 5 dígitos)
   - Aprobación parental (apretón de manos)
   - Catálogo con filtros
   - Perfil gamificado y tabla de líderes
   - Medidor de impacto (valores simulados)
   ========================================================= */

/* ---------------------------
   Estado global (simulado)
   --------------------------- */
const state = {
  role: null,              // "parent" | "child"
  familyCode: null,        // Código de 5 dígitos
  approvalPending: false,  // Solicitud de aprobación
  impact: { toys: 1280, plastic: 540, co2: 920 }, // Valores demo
  catalog: [
    // Íconos en lugar de fotos reales
    { title: "Carrito rojo", icon: "🚗", type: "swap", condition: "good" },
    { title: "Muñeca clásica", icon: "🧍‍♀️", type: "donate", condition: "perfect" },
    { title: "Rompecabezas 100 piezas", icon: "🧩", type: "sell", condition: "good" },
    { title: "Pelota saltarina", icon: "🏀", type: "swap", condition: "love" },
    { title: "Robot de juguete", icon: "🤖", type: "sell", condition: "perfect" },
    { title: "Libro ilustrado", icon: "📚", type: "donate", condition: "good" }
  ],
  leaderboard: [
    { user: "Juanito", donations: 12, swaps: 8, sales: 3 },
    { user: "María", donations: 9, swaps: 11, sales: 1 },
    { user: "Lupita", donations: 15, swaps: 4, sales: 5 },
    { user: "Carlos", donations: 7, swaps: 9, sales: 2 }
  ],
  profile: {
    name: "Usuario Demo",
    level: "Confiable",
    badges: ["✅", "🎁", "🔄", "💰"]
  }
};

/* ---------------------------
   Utilidades
   --------------------------- */
function $(sel) { return document.querySelector(sel); }
function createEl(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else el.setAttribute(k, v);
  });
  children.forEach(c => el.appendChild(c));
  return el;
}

/* ---------------------------
   Render: Impacto (Home + Panel)
   --------------------------- */
function renderImpact() {
  $("#impactToys").textContent = state.impact.toys.toLocaleString();
  $("#impactPlastic").textContent = state.impact.plastic.toLocaleString();
  $("#impactCO2").textContent = state.impact.co2.toLocaleString();

  $("#panelToys").textContent = state.impact.toys.toLocaleString();
  $("#panelPlastic").textContent = state.impact.plastic.toLocaleString();
  $("#panelCO2").textContent = state.impact.co2.toLocaleString();
}

/* ---------------------------
   Centro Familiar: roles
   --------------------------- */
function setupFamilyCenter() {
  document.querySelectorAll(".role-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.role = btn.getAttribute("data-role"); // "parent" o "child"
      const lang = document.documentElement.getAttribute("data-lang");
      const msg = state.role === "parent"
        ? (lang === "es" ? "Rol seleccionado: Padre/Madre (Administrador)." : "Role selected: Parent (Admin).")
        : (lang === "es" ? "Rol seleccionado: Niño/a (Protegido)." : "Role selected: Child (Protected).");
      $("#familyStatus").textContent = msg;
    });
  });

  $("#createFamilyBtn").addEventListener("click", () => {
    // Genera un código de 5 dígitos
    const code = Math.floor(10000 + Math.random() * 90000).toString();
    state.familyCode = code;
    const lang = document.documentElement.getAttribute("data-lang");
    $("#familyStatus").textContent = lang === "es"
      ? `Familia creada. Código: ${code}`
      : `Family created. Code: ${code}`;
  });

  $("#joinFamilyBtn").addEventListener("click", () => {
    const inputCode = $("#familyCodeInput").value.trim();
    const lang = document.documentElement.getAttribute("data-lang");
    if (/^\d{5}$/.test(inputCode)) {
      state.familyCode = inputCode;
      $("#familyStatus").textContent = lang === "es"
        ? `Unido a la familia con código: ${inputCode}`
        : `Joined family with code: ${inputCode}`;
    } else {
      $("#familyStatus").textContent = lang === "es"
        ? "Código inválido. Debe tener 5 dígitos."
        : "Invalid code. Must be 5 digits.";
    }
  });

  $("#requestApprovalBtn").addEventListener("click", () => {
    const lang = document.documentElement.getAttribute("data-lang");
    if (!state.familyCode) {
      $("#approvalStatus").textContent = lang === "es"
        ? "Primero crea o únete a una familia."
        : "Create or join a family first.";
      return;
    }
    state.approvalPending = true;
    $("#approvalStatus").textContent = lang === "es"
      ? "Solicitud enviada. Esperando aprobación del padre/madre (Buzz/Email)."
      : "Request sent. Waiting for parent approval (Buzz/Email).";

    // Simula aprobación automática tras 2 segundos
    setTimeout(() => {
      state.approvalPending = false;
      $("#approvalStatus").textContent = lang === "es"
        ? "Aprobación recibida. Puedes continuar con el intercambio/venta."
        : "Approval received. You may proceed with the swap/sale.";
    }, 2000);
  });
}

/* ---------------------------
   Catálogo: render + filtros
   --------------------------- */
function renderCatalog(items = state.catalog) {
  const list = $("#catalogList");
  list.innerHTML = "";
  items.forEach(item => {
    const card = createEl("div", { class: "item-card" }, [
      createEl("div", { class: "item-icon", text: item.icon }),
      createEl("h4", { class: "item-title", text: item.title }),
      createEl("p", { class: "item-meta", text: `Tipo: ${item.type} | Condición: ${item.condition}` }),
      createEl("div", { class: "item-tags" }, [
        createEl("span", { class: "tag", text: item.type }),
        createEl("span", { class: "tag", text: item.condition })
      ])
    ]);
    list.appendChild(card);
  });
}

function setupCatalogFilters() {
  $("#applyFiltersBtn").addEventListener("click", () => {
    const type = $("#filterType").value;       // all | donate | swap | sell
    const cond = $("#filterCondition").value;  // all | perfect | good | love
    const filtered = state.catalog.filter(item => {
      const typeOk = type === "all" ? true : item.type === type;
      const condOk = cond === "all" ? true : item.condition === cond;
      return typeOk && condOk;
    });
    renderCatalog(filtered);
  });
}

/* ---------------------------
   Perfil y tabla de líderes
   --------------------------- */
function renderProfile() {
  $("#profileName").textContent = state.profile.name;
  // El texto de nivel se maneja por i18n; aquí solo podrías cambiar el nivel si lo deseas.
  const badgeList = $("#badgeList");
  badgeList.innerHTML = "";
  state.profile.badges.forEach(b => {
    const span = createEl("span", { class: "badge", text: b });
    badgeList.appendChild(span);
  });
}

function renderLeaderboard() {
  const tbody = $("#leaderboardBody");
  tbody.innerHTML = "";
  state.leaderboard.forEach(row => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.user}</td>
      <td>${row.donations}</td>
      <td>${row.swaps}</td>
      <td>${row.sales}</td>
    `;
    tbody.appendChild(tr);
  });
}

/* ---------------------------
   Inicialización
   --------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderImpact();
  setupFamilyCenter();
  renderCatalog();
  setupCatalogFilters();
  renderProfile();
  renderLeaderboard();
});
