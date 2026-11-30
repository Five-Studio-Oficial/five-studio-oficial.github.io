// ============================================================
// CONFIGURAÇÕES PÚBLICAS DO SITE
// ------------------------------------------------------------
// ATENÇÃO: tudo neste arquivo fica visível para qualquer visitante.
// NUNCA coloque aqui senhas, tokens secretos, chaves privadas de API
// ou credenciais de banco de dados. Só vão aqui identificadores públicos.
// ============================================================
window.SITE_CONFIG = {
  // E-mail e Instagram da FIVE STUDIO
  CONTACT_EMAIL: "five.studio235@gmail.com",
  INSTAGRAM: "five.studio235",

  // WhatsApp: código do país + DDD, somente números. Ex.: "5549999999999"
  // Vazio = o botão de WhatsApp fica escondido.
  WHATSAPP_NUMBER: "",

  // Formulário de contato. Cole aqui o endereço público do seu serviço de
  // formulários (ex.: Formspree: "https://formspree.io/f/xxxxxxxx").
  // Vazio = o formulário abre o app de e-mail do visitante como alternativa.
  FORM_ENDPOINT: "https://formspree.io/f/mgakjnav",

  // Proteção anti-spam opcional (Cloudflare Turnstile). Use só a chave PÚBLICA
  // ("site key"). A chave secreta fica no painel do serviço, nunca aqui.
  TURNSTILE_SITE_KEY: "",

  // Google Analytics 4 — ID de medição público, no formato "G-XXXXXXXXXX".
  // Só é carregado se o visitante aceitar os cookies. Vazio = sem analytics.
  ANALYTICS_ID: ""
};

