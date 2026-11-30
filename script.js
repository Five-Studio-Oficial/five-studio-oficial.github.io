// ============================================================
// FIVE STUDIO — comportamento da página inicial
// Configurações públicas ficam em config.js (nunca coloque segredos no front-end).
// ============================================================
const CFG = window.SITE_CONFIG || {};

// Velocidades (pixels por segundo). Menor = mais lento.
const CAROUSEL_SPEED = 45;
const TICKER_SPEED = 35;

// Tipos de trabalho -> cor do fundo da seção de clientes.
const CATEGORIES = {
  auto:       { tag: "Projeto",     color: "#7a3fc2" },
  comida:     { tag: "Gastronomia", color: "#e0781a" },
  moda:       { tag: "Moda",        color: "#7b52d6" },
  beleza:     { tag: "Beleza",      color: "#d4487f" },
  tecnologia: { tag: "Tecnologia",  color: "#2f80d6" },
  natureza:   { tag: "Bem-estar",   color: "#35a864" },
  outros:     { tag: "Projeto",     color: "#7a3fc2" }
};

// ------------------------------------------------------------
// PORTFÓLIO — troque os exemplos por trabalhos reais.
// Coloque as fotos (já comprimidas, ~100 a 200 KB) na pasta cards/ e preencha "image" e "alt":
//   { name: "Café Central", description: "Cafeteria", category: "comida",
//     image: "cards/cafe-central.webp", alt: "Fotos de cafés e doces do Café Central" }
// Categorias: comida, moda, beleza, tecnologia, natureza, outros ou auto (cor da foto).
// Quando houver ao menos um item sem "demo: true", os exemplos somem.
// ------------------------------------------------------------
const PORTFOLIO = [
  { brand: true, name: "FIVE STUDIO", description: "Brand & Technology", category: "outros", image: "cards/Logo_Five_Studio.jpg", alt: "Logotipo da FIVE STUDIO: símbolo 5F em cinza e roxo" },
  { demo: true, name: "Sabor em destaque", description: "Referência visual: gastronomia", category: "comida", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=82", alt: "Hambúrguer artesanal com alface, queijo e pão tostado" },
  { demo: true, name: "Moda com atitude", description: "Referência visual: moda", category: "moda", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=82", alt: "Pessoas escolhendo roupas em uma loja de moda" },
  { demo: true, name: "Café & confeitaria", description: "Referência visual: cafeteria", category: "comida", image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=82", alt: "Café sendo preparado em uma cafeteria" },
  { demo: true, name: "Beleza em foco", description: "Referência visual: beleza", category: "beleza", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=82", alt: "Produtos de maquiagem organizados sobre uma bancada" },
  { demo: true, name: "Tech que conecta", description: "Referência visual: tecnologia", category: "tecnologia", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=82", alt: "Equipe colaborando em computadores em um escritório" },
  { demo: true, name: "Vida e natureza", description: "Referência visual: bem-estar", category: "natureza", image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=900&q=82", alt: "Pessoa praticando alongamento em um espaço tranquilo" }
];

// ============================================================
const $ = id => document.getElementById(id);
const clientsSection = $("clientes");
const track = $("carouselTrack");
const safeText = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

$("year").textContent = new Date().getFullYear();

// ---------- WhatsApp (só aparece se o número estiver configurado) ----------
(function setupWhatsApp() {
  const btn = $("whatsappButton");
  if (CFG.WHATSAPP_NUMBER && /^\d{10,15}$/.test(CFG.WHATSAPP_NUMBER)) {
    btn.href = `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Conheci a FIVE STUDIO pelo site e gostaria de conversar.")}`;
    btn.classList.remove("hidden");
  }
})();

// ---------- Cores ----------
function hexToRgb(hex) { const n = parseInt(hex.replace("#", ""), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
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
// Tons escuros (bom contraste com o texto branco da seção).
function toneFromRgb(rgb) {
  const [h, s] = rgbToHsl(rgb);
  const sat = Math.round(Math.min(.75, Math.max(.4, s)) * 100);
  return { tone: `hsl(${Math.round(h)} ${sat}% 22%)`, dark: `hsl(${Math.round(h)} ${Math.round(sat * .7)}% 7%)` };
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
          const sat = (Math.max(R, G, B) - Math.min(R, G, B)) / 255, lum = (R + G + B) / 765;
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
const categoryTone = item => toneFromRgb(hexToRgb(item.color || (CATEGORIES[item.category] || CATEGORIES.outros).color));

// ---------- Carrossel ----------
let currentCard = null, sectionVisible = false;

function getItems() {
  const brand = PORTFOLIO.filter(i => i.brand);
  const rest = PORTFOLIO.filter(i => !i.brand);
  const real = rest.filter(i => !i.demo);
  return [...brand, ...(real.length ? real : rest)];
}
function cardHTML(item, key) {
  const cat = CATEGORIES[item.category] || CATEGORIES.outros;
  const art = item.image
    ? `<img src="${safeText(item.image)}" alt="${safeText(item.alt || item.name)}" loading="lazy" decoding="async" width="900" height="1125">`
    : `<div class="work-art" role="img" aria-label="${safeText(item.name)} (exemplo ilustrativo)" style="--c1:${safeText(item.c1 || "#7a3fc2")};--c2:${safeText(item.c2 || "#25103f")}">${safeText(item.name)}</div>`;
  const t = item._tone || categoryTone(item);
  const meta = item.brand ? "" : `<div class="work-meta"><span class="work-tag">${safeText(cat.tag.toUpperCase())}</span><h3>${safeText(item.name)}</h3><p>${safeText(item.description || "Cliente FIVE STUDIO")}</p></div>`;
  return `<article class="work-card${item.brand ? " work-brand" : ""}" data-key="${key}" data-tone="${safeText(t.tone)}" data-dark="${safeText(t.dark)}">${art}${meta}</article>`;
}
function renderCarousel() {
  const items = getItems();
  let set = [];
  while (set.length < 6) set = set.concat(items.map((it, k) => ({ it, k })));
  const html = set.map(({ it, k }) => cardHTML(it, k)).join("");
  // 2ª cópia só para o loop: escondida de leitores de tela
  track.innerHTML = html + `<div class="dup" aria-hidden="true">${html}</div>`;
  currentCard = null;
  setCarouselSpeed();

  $("portfolioDisclaimer").textContent = items.some(i => i.demo)
    ? "Imagens e nomes desta prévia são referências ilustrativas, não representam clientes ou trabalhos realizados. Veja projetos reais no nosso Instagram."
    : "";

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
}
function setCarouselSpeed() {
  track.style.setProperty("--dur", Math.max(30, track.scrollWidth / 2 / CAROUSEL_SPEED) + "s");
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
setInterval(() => { if (!document.hidden) updateActive(); }, 400);
renderCarousel();

// ---------- Avaliações ----------
let selectedRating = 0;
document.querySelectorAll(".rating-picker button").forEach(button => button.addEventListener("click", () => {
  selectedRating = Number(button.dataset.rating);
  $("reviewRating").value = String(selectedRating);
  document.querySelectorAll(".rating-picker button").forEach(star => {
    const active = Number(star.dataset.rating) <= selectedRating;
    star.textContent = active ? "★" : "☆";
    star.setAttribute("aria-pressed", String(Number(star.dataset.rating) === selectedRating));
  });
}));
$("reviewForm").addEventListener("submit", e => {
  e.preventDefault();
  const status = $("reviewStatus");
  if (!selectedRating) { status.textContent = "Escolha uma nota de 1 a 5 estrelas para continuar."; return; }
  const subject = `Avaliação do site — ${$("reviewName").value.trim()}`;
  const body = `Nome: ${$("reviewName").value.trim()}\nNota: ${selectedRating} de 5 estrelas\n\nAvaliação:\n${$("reviewMessage").value.trim()}`;
  window.location.href = `mailto:${CFG.CONTACT_EMAIL || "five.studio235@gmail.com"}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Abrimos seu aplicativo de e-mail com a avaliação pronta. Envie a mensagem para concluir.";
});

// ---------- Faixa de valores ----------
const tickerTrack = $("tickerTrack");
function setupTicker() { tickerTrack.style.setProperty("--ticker-dur", Math.max(20, tickerTrack.scrollWidth / 2 / TICKER_SPEED) + "s"); }
setupTicker();
window.addEventListener("load", () => { setupTicker(); setCarouselSpeed(); });
window.addEventListener("resize", () => { setupTicker(); setCarouselSpeed(); });

// ---------- Menu ----------
$("menuToggle").addEventListener("click", () => {
  const opened = $("mainNav").classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded", String(opened));
});
document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => {
  $("mainNav").classList.remove("open");
  $("menuToggle").setAttribute("aria-expanded", "false");
}));

// ============================================================
// FORMULÁRIO DE CONTATO — validação + proteção contra spam
// ============================================================
const form = $("contactForm");
const statusEl = $("cfStatus");
const formLoadedAt = Date.now();
let turnstileToken = "";

// Turnstile (opcional): só a chave pública fica aqui; a secreta fica no serviço que recebe o formulário.
if (CFG.TURNSTILE_SITE_KEY) {
  const s = document.createElement("script");
  s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  s.async = true; s.defer = true;
  s.onload = () => window.turnstile && window.turnstile.render("#turnstileBox", {
    sitekey: CFG.TURNSTILE_SITE_KEY, theme: "dark",
    callback: t => { turnstileToken = t; }, "expired-callback": () => { turnstileToken = ""; }
  });
  document.head.appendChild(s);
}

const RULES = {
  cfName:    v => v.trim().length < 2 ? "Informe seu nome (mínimo 2 letras)." : "",
  cfEmail:   v => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Informe um e-mail válido, como nome@exemplo.com." : "",
  cfPhone:   v => v.trim() && !/^[\d\s()+-]{8,20}$/.test(v.trim()) ? "Use apenas números, espaços, ( ) + e -." : "",
  cfMessage: v => v.trim().length < 10 ? "Conte um pouco mais (mínimo 10 caracteres)." : ""
};
function showError(id, msg) {
  const input = $(id), err = $(id + "Err");
  err.textContent = msg;
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  if (msg) input.setAttribute("aria-describedby", id + "Err"); else input.removeAttribute("aria-describedby");
  return !msg;
}
function validate() {
  let firstBad = null;
  Object.keys(RULES).forEach(id => { if (!showError(id, RULES[id]($(id).value)) && !firstBad) firstBad = $(id); });
  const okConsent = $("cfConsent").checked;
  $("cfConsentErr").textContent = okConsent ? "" : "Para enviar, é preciso concordar com a Política de Privacidade.";
  if (!okConsent && !firstBad) firstBad = $("cfConsent");
  if (firstBad) firstBad.focus();
  return !firstBad;
}
Object.keys(RULES).forEach(id => $(id).addEventListener("blur", () => showError(id, RULES[id]($(id).value))));
$("cfConsent").addEventListener("change", () => { if ($("cfConsent").checked) $("cfConsentErr").textContent = ""; });

function setStatus(msg, kind) { statusEl.textContent = msg; statusEl.className = "form-status" + (kind ? " is-" + kind : ""); }

form.addEventListener("submit", async e => {
  e.preventDefault();
  setStatus("");
  if (!validate()) return;

  // Anti-spam 1: campo-isca (robôs preenchem; pessoas não veem). Finge sucesso e descarta.
  if ($("cfWebsite").value) { setStatus("Mensagem enviada! Obrigado.", "ok"); form.reset(); return; }
  // Anti-spam 2: envio rápido demais (menos de 4 segundos desde que a página abriu).
  if (Date.now() - formLoadedAt < 4000) { setStatus("Aguarde alguns segundos e clique em enviar novamente.", "error"); return; }
  // Anti-spam 3: limite de 1 envio por minuto neste navegador.
  try {
    const last = Number(localStorage.getItem("fs_last_submit") || 0);
    if (Date.now() - last < 60000) { setStatus("Você acabou de enviar uma mensagem. Aguarde 1 minuto para enviar outra.", "error"); return; }
  } catch {}
  // Anti-spam 4: desafio Turnstile, quando configurado.
  if (CFG.TURNSTILE_SITE_KEY && !turnstileToken) { setStatus("Conclua a verificação de segurança antes de enviar.", "error"); return; }

  const data = {
    name: $("cfName").value.trim().slice(0, 80),
    email: $("cfEmail").value.trim().slice(0, 120),
    phone: $("cfPhone").value.trim().slice(0, 20),
    message: $("cfMessage").value.trim().slice(0, 1000)
  };
  const btn = $("cfSubmit");
  btn.disabled = true;

  if (CFG.FORM_ENDPOINT && /^https:\/\//.test(CFG.FORM_ENDPOINT)) {
    try {
      const res = await fetch(CFG.FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ ...data, "cf-turnstile-response": turnstileToken })
      });
      if (!res.ok) throw new Error("status " + res.status);
      try { localStorage.setItem("fs_last_submit", String(Date.now())); } catch {}
      setStatus("Mensagem enviada! Responderemos em breve pelo e-mail informado.", "ok");
      form.reset();
      if (window.turnstile) window.turnstile.reset();
      turnstileToken = "";
    } catch {
      setStatus(`Não foi possível enviar agora. Tente novamente ou escreva para ${CFG.CONTACT_EMAIL}.`, "error");
    }
  } else {
    // Sem serviço de formulário configurado: abre o app de e-mail do visitante.
    const subject = `Contato pelo site — ${data.name}`;
    const body = `Nome: ${data.name}\nE-mail: ${data.email}\nTelefone: ${data.phone || "-"}\n\n${data.message}`;
    window.location.href = `mailto:${CFG.CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Abrimos o seu aplicativo de e-mail com a mensagem pronta. É só enviar!", "ok");
  }
  btn.disabled = false;
});

// ============================================================
// ============================================================
// AGENDAMENTO — pedido sujeito à aprovação da FIVE STUDIO
// ============================================================
(function setupBooking() {
  const form = $("bookingForm");
  if (!form) return;
  const dateInput = $("bookingDate");
  const timeSelect = $("bookingTime");
  const status = $("bookingStatus");
  const submit = $("bookingSubmit");
  const toLocalDate = date => {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  };
  const today = new Date();
  const lastDate = new Date(today);
  lastDate.setDate(lastDate.getDate() + 90);
  dateInput.min = toLocalDate(today);
  dateInput.max = toLocalDate(lastDate);

  function updateTimes() {
    timeSelect.replaceChildren(new Option("Selecione um horário", ""));
    dateInput.setCustomValidity("");
    if (!dateInput.value) return;
    const selected = new Date(dateInput.value + "T12:00:00");
    const day = selected.getDay();
    if (day === 0 || day === 6) {
      dateInput.setCustomValidity("Escolha um dia de segunda a sexta.");
      status.textContent = "Os pedidos de agendamento são feitos para dias úteis.";
      return;
    }
    for (let minutes = 9 * 60; minutes < 17 * 60; minutes += 30) {
      const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
      const mins = String(minutes % 60).padStart(2, "0");
      timeSelect.add(new Option(hours + ":" + mins, hours + ":" + mins));
    }
    status.textContent = "Escolha um horário para solicitar. A empresa ainda precisa confirmar a disponibilidade.";
  }
  dateInput.addEventListener("change", updateTimes);
  if (dateInput.value) updateTimes();

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = {
      tipo: "Solicitação de agendamento — aguarda aprovação",
      nome: $("bookingName").value.trim(),
      empresa: $("bookingBusiness").value.trim(),
      email: $("bookingEmail").value.trim(),
      whatsapp: $("bookingPhone").value.trim(),
      assunto: $("bookingService").value,
      formato: $("bookingFormat").value,
      local: $("bookingLocation").value.trim(),
      data_desejada: dateInput.value,
      horario_desejado: timeSelect.value,
      duracao_sugerida: "30 minutos",
      mensagem: $("bookingMessage").value.trim()
    };
    submit.disabled = true;
    status.className = "booking-status";
    status.textContent = "Enviando o pedido…";

    if (CFG.FORM_ENDPOINT && /^https:\/\//.test(CFG.FORM_ENDPOINT)) {
      try {
        const response = await fetch(CFG.FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error("status " + response.status);
        form.reset();
        updateTimes();
        status.className = "booking-status is-ok";
        status.textContent = "Pedido enviado para análise. A FIVE STUDIO confirmará ou sugerirá outro horário por e-mail ou WhatsApp.";
      } catch {
        status.className = "booking-status is-error";
        status.textContent = "Não foi possível enviar agora. Tente novamente ou escreva para " + CFG.CONTACT_EMAIL + ".";
      }
    } else {
      const subject = "Solicitação de agendamento — " + data.nome;
      const body = [
        data.tipo, "",
        "Nome: " + data.nome,
        "Empresa: " + data.empresa,
        "E-mail: " + data.email,
        "WhatsApp: " + data.whatsapp,
        "Assunto: " + data.assunto,
        "Formato: " + data.formato,
        "Local/observação: " + (data.local || "-"),
        "Data desejada: " + data.data_desejada,
        "Horário desejado: " + data.horario_desejado,
        "Duração sugerida: " + data.duracao_sugerida, "",
        "Sobre a conversa:", data.mensagem, "",
        "Este pedido aguarda aprovação da FIVE STUDIO."
      ].join("\n");
      window.location.href = "mailto:" + CFG.CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      status.className = "booking-status";
      status.textContent = "Seu aplicativo de e-mail será aberto com o pedido pronto. Envie a mensagem para a empresa analisar; o horário só fica confirmado após a resposta da FIVE STUDIO.";
    }
    submit.disabled = false;
  });
})();
// ANIMAÇÕES — entrada ao rolar + brilho que segue o mouse
// ============================================================
(function animations() {
  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.2 });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add("in"));
  }
  document.querySelectorAll(".value-card, .svc").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
})();

