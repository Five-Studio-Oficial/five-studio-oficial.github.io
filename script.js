// ============================================================
// CONFIGURAÇÕES DA FIVE STUDIO
// ============================================================
// WhatsApp: código do país + DDD, somente números. Ex.: "5549999999999"
const WHATSAPP_NUMBER = "";
const CONTACT_EMAIL = "five.studio235@gmail.com";

// Apenas demonstração local. Não é autenticação segura.
const DEMO_ADMIN_PASSWORD = "five-demo";
const STORAGE_KEY = "fiveStudioDemoClients";

// Velocidade do carrossel (pixels por segundo). Menor = mais lento.
const CAROUSEL_SPEED = 45;

// Tipos de trabalho -> cor do fundo da seção de clientes.
// "auto" tenta pegar a cor dominante da própria foto.
const CATEGORIES = {
  auto:       { label: "Automático (pela cor da foto)", tag: "Projeto",       color: "#7a3fc2" },
  comida:     { label: "Comida e bebida",               tag: "Gastronomia",   color: "#e0781a" },
  moda:       { label: "Moda e roupas",                 tag: "Moda",          color: "#7b52d6" },
  beleza:     { label: "Beleza e estética",             tag: "Beleza",        color: "#d4487f" },
  tecnologia: { label: "Tecnologia",                    tag: "Tecnologia",    color: "#2f80d6" },
  natureza:   { label: "Saúde e natureza",              tag: "Bem-estar",     color: "#35a864" },
  outros:     { label: "Outros",                        tag: "Projeto",       color: "#7a3fc2" }
};

// ------------------------------------------------------------
// PORTFÓLIO — troque os exemplos por trabalhos reais.
// Coloque as fotos em cards/ e preencha "image".
// Exemplo:
//   { name: "Café Central", description: "Cafeteria", category: "comida",
//     image: "cards/cafe-central.jpg" }
// Quando houver ao menos um item sem "demo: true", os exemplos somem.
// ------------------------------------------------------------
const PORTFOLIO = [
  // Card fixo da marca (sempre aparece primeiro no carrossel)
  { brand: true, name: "FIVE STUDIO", description: "Brand & Technology", category: "outros", image: "cards/Logo_Five_Studio.jpg" },
  { demo: true, name: "Sabor em destaque", description: "Exemplo: hamburgueria",   category: "comida",     c1: "#f0a030", c2: "#a83a10" },
  { demo: true, name: "Moda com atitude",  description: "Exemplo: loja de roupas",  category: "moda",       c1: "#8a64e8", c2: "#2c1a63" },
  { demo: true, name: "Café & confeitaria",description: "Exemplo: cafeteria",       category: "comida",     c1: "#c98a52", c2: "#5a3019", color: "#a0622d" },
  { demo: true, name: "Beleza em foco",    description: "Exemplo: salão de beleza", category: "beleza",     c1: "#ef6a9f", c2: "#6e1d44" },
  { demo: true, name: "Tech que conecta",  description: "Exemplo: assistência técnica", category: "tecnologia", c1: "#4a98ea", c2: "#10305a" },
  { demo: true, name: "Vida e natureza",   description: "Exemplo: espaço de bem-estar", category: "natureza", c1: "#52c27c", c2: "#14452b" }
];

// ============================================================
const whatsappButton = document.getElementById("whatsappButton");
const whatsappHint = document.getElementById("whatsappHint");
const adminDialog = document.getElementById("adminDialog");
const adminLoginView = document.getElementById("adminLoginView");
const adminPanelView = document.getElementById("adminPanelView");
const adminError = document.getElementById("adminError");
const clientForm = document.getElementById("clientForm");
const clientsSection = document.getElementById("clientes");
const carousel = document.getElementById("carousel");
const track = document.getElementById("carouselTrack");
let clients = readClients();

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- WhatsApp ----------
function setupWhatsApp() {
  if (WHATSAPP_NUMBER && /^\d+$/.test(WHATSAPP_NUMBER)) {
    whatsappButton.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Conheci a FIVE STUDIO pelo site e gostaria de conversar.")}`;
    whatsappHint.textContent = "Você será direcionado para uma conversa com a FIVE STUDIO no WhatsApp.";
  } else {
    whatsappButton.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Contato — FIVE STUDIO") + "&body=" + encodeURIComponent("Olá! Conheci a FIVE STUDIO pelo site e gostaria de conversar.");
    whatsappHint.textContent = "Este botão abre um e-mail para five.studio235@gmail.com.";
  }
}
setupWhatsApp();

// ---------- Armazenamento ----------
function readClients() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveClients() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(clients)); return true; }
  catch { return false; }
}
function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

// ---------- Cores ----------
function hexToRgb(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > .5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0));
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}
// Converte uma cor em dois tons escuros e ricos para o fundo.
function toneFromRgb(rgb) {
  const [h, s] = rgbToHsl(rgb);
  const sat = Math.round(Math.min(.75, Math.max(.4, s)) * 100);
  return { tone: `hsl(${Math.round(h)} ${sat}% 27%)`, dark: `hsl(${Math.round(h)} ${Math.round(sat * .7)}% 8%)` };
}
function extractColor(src) {
  return new Promise(resolve => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = c.height = 24;
        const x = c.getContext("2d"); x.drawImage(im, 0, 0, 24, 24);
        const d = x.getImageData(0, 0, 24, 24).data;
        let r = 0, g = 0, b = 0, w = 0;
        for (let i = 0; i < d.length; i += 4) {
          const R = d[i], G = d[i + 1], B = d[i + 2];
          const mx = Math.max(R, G, B), mn = Math.min(R, G, B);
          const sat = (mx - mn) / 255, lum = (R + G + B) / 765;
          const wt = 0.05 + sat * sat * 4 + (lum > .12 && lum < .9 ? .15 : 0);
          r += R * wt; g += G * wt; b += B * wt; w += wt;
        }
        resolve([r / w, g / w, b / w]);
      } catch { resolve(null); }
    };
    im.onerror = () => resolve(null);
    im.src = src;
  });
}
function categoryTone(item) {
  const cat = CATEGORIES[item.category] || CATEGORIES.outros;
  return toneFromRgb(hexToRgb(item.color || cat.color));
}

// ---------- Carrossel ----------
let currentCard = null;
let sectionVisible = false;

function getItems() {
  const brand = PORTFOLIO.filter(i => i.brand);
  const rest = [...PORTFOLIO.filter(i => !i.brand), ...clients];
  const real = rest.filter(i => !i.demo);
  return [...brand, ...(real.length ? real : rest)];
}
function cardHTML(item, key) {
  const cat = CATEGORIES[item.category] || CATEGORIES.outros;
  const art = item.image
    ? `<img src="${safeText(item.image)}" alt="${safeText(item.name)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'work-art',textContent:this.alt}))">`
    : `<div class="work-art" style="--c1:${safeText(item.c1 || "#7a3fc2")};--c2:${safeText(item.c2 || "#25103f")}">${safeText(item.name)}</div>`;
  const t = (item._tone || categoryTone(item));
  const meta = item.brand ? "" : `<div class="work-meta"><span class="work-tag">${safeText(cat.tag.toUpperCase())}</span><h3>${safeText(item.name)}</h3><p>${safeText(item.description || "Cliente FIVE STUDIO")}</p></div>`;
  return `<article class="work-card${item.brand ? " work-brand" : ""}" data-key="${key}" data-tone="${safeText(t.tone)}" data-dark="${safeText(t.dark)}">${art}${meta}</article>`;
}
function renderCarousel() {
  const items = getItems();
  let set = [];
  while (set.length < 6) set = set.concat(items.map((it, k) => ({ it, k })));
  const html = set.map(({ it, k }) => cardHTML(it, k)).join("");
  track.innerHTML = html + html; // duplicado para o loop contínuo
  currentCard = null;

  const setWidth = track.scrollWidth / 2;
  track.style.setProperty("--dur", Math.max(30, setWidth / CAROUSEL_SPEED) + "s");

  document.getElementById("portfolioDisclaimer").textContent = items.some(i => i.demo)
    ? "Os cards acima são exemplos demonstrativos. Substitua por fotos reais em script.js (PORTFOLIO) ou pela área administrativa."
    : "";

  // Cor automática pela foto
  items.forEach((it, k) => {
    if (it.image && it.category === "auto") {
      extractColor(it.image).then(rgb => {
        if (!rgb) return;
        it._tone = toneFromRgb(rgb);
        track.querySelectorAll(`[data-key="${k}"]`).forEach(c => { c.dataset.tone = it._tone.tone; c.dataset.dark = it._tone.dark; });
        currentCard = null; updateActive();
      });
    }
  });
  updateActive();
  renderAdminList();
}
function updateActive() {
  if (!sectionVisible) return;
  const mid = window.innerWidth / 2;
  let best = null, bestDist = Infinity;
  track.querySelectorAll(".work-card").forEach(c => {
    const r = c.getBoundingClientRect();
    const d = Math.abs(r.left + r.width / 2 - mid);
    if (d < bestDist) { bestDist = d; best = c; }
  });
  if (!best || best === currentCard) return;
  if (currentCard) currentCard.classList.remove("is-active");
  currentCard = best;
  best.classList.add("is-active");
  clientsSection.style.setProperty("--tone", best.dataset.tone);
  clientsSection.style.setProperty("--tone-dark", best.dataset.dark);
}
new IntersectionObserver(([e]) => { sectionVisible = e.isIntersecting; updateActive(); }, { threshold: 0.1 }).observe(clientsSection);
setInterval(updateActive, 400);

// ---------- Admin ----------
const categorySelect = document.getElementById("clientCategory");
categorySelect.innerHTML = Object.entries(CATEGORIES).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("");

function renderAdminList() {
  const list = document.getElementById("adminClientList");
  if (!list) return;
  list.innerHTML = clients.map((c, i) => `<div class="admin-client-item"><span>${safeText(c.name)}</span><button type="button" data-remove="${i}">Remover</button></div>`).join("");
  list.querySelectorAll("[data-remove]").forEach(btn => btn.addEventListener("click", () => {
    clients.splice(Number(btn.dataset.remove), 1); saveClients(); renderCarousel();
  }));
}
// Reduz a foto enviada para caber no armazenamento do navegador
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onerror = reject;
    fr.onload = () => {
      const im = new Image();
      im.onerror = reject;
      im.onload = () => {
        const max = 900, scale = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement("canvas");
        c.width = Math.round(im.width * scale); c.height = Math.round(im.height * scale);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}

document.getElementById("adminOpen").addEventListener("click", () => {
  adminError.textContent = "";
  adminLoginView.classList.remove("hidden");
  adminPanelView.classList.add("hidden");
  document.getElementById("adminPassword").value = "";
  adminDialog.showModal();
});
document.getElementById("adminLogin").addEventListener("click", () => {
  if (document.getElementById("adminPassword").value === DEMO_ADMIN_PASSWORD) {
    adminLoginView.classList.add("hidden");
    adminPanelView.classList.remove("hidden");
    renderAdminList();
  } else {
    adminError.textContent = "Senha incorreta. Confira a senha temporária do protótipo.";
  }
});
document.getElementById("adminPassword").addEventListener("keydown", e => {
  if (e.key === "Enter") { e.preventDefault(); document.getElementById("adminLogin").click(); }
});
document.getElementById("adminLogout").addEventListener("click", () => {
  adminPanelView.classList.add("hidden"); adminLoginView.classList.remove("hidden");
});
clientForm.addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const description = document.getElementById("clientDescription").value.trim();
  const category = categorySelect.value;
  const file = document.getElementById("clientFile").files[0];
  let image = document.getElementById("clientImage").value.trim();
  if (!name) return;
  if (file) {
    try { image = await fileToDataUrl(file); }
    catch { alert("Não foi possível ler essa imagem. Tente outro arquivo."); return; }
  }
  clients.push({ name, description, category, image });
  if (!saveClients()) {
    clients.pop();
    alert("A imagem é grande demais para o armazenamento do navegador. Use uma foto menor ou uma URL.");
    return;
  }
  renderCarousel(); clientForm.reset();
});

// ---------- Faixa de valores (move para a direita) ----------
const TICKER_SPEED = 35; // pixels por segundo
const tickerTrack = document.getElementById("tickerTrack");
function setupTicker() {
  const w = tickerTrack.scrollWidth / 2;
  tickerTrack.style.setProperty("--ticker-dur", Math.max(20, w / TICKER_SPEED) + "s");
}
setupTicker();
window.addEventListener("load", setupTicker);
window.addEventListener("resize", setupTicker);

// ---------- Menu e diálogo ----------
document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const opened = nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(opened));
});
document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => {
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}));
adminDialog.addEventListener("click", e => {
  if (e.target === adminDialog) adminDialog.close();
});

renderCarousel();
window.addEventListener("resize", () => {
  track.style.setProperty("--dur", Math.max(30, track.scrollWidth / 2 / CAROUSEL_SPEED) + "s");
});
