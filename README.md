# FIVE STUDIO — site institucional

Site estático (HTML, CSS e JavaScript). Para ver no computador, abra `index.html` no navegador.

## Estrutura
```
index.html            página inicial
privacidade.html      Política de Privacidade (LGPD)
termos.html           Termos e Condições
404.html              página de erro personalizada
styles.css, script.js visual e comportamento
config.js             configurações PÚBLICAS (e-mail, WhatsApp, formulário, analytics)
consent.js            banner de cookies + Analytics só após aceite
force-https.js        reforço de redirecionamento para HTTPS
cards/                logo (versões otimizadas), imagem de prévia e fotos do portfólio
favicon.ico, *.png    ícones do site
robots.txt, sitemap.xml, site.webmanifest
.htaccess / netlify.toml / vercel.json   configurações de servidor (use só a da sua hospedagem)
```

## Publicação e Google
O fluxo em `.github/workflows/pages.yml` publica o site quando há atualização na branch `main`. No repositório, ative **Settings → Pages → Build and deployment → GitHub Actions**. Endereço público previsto: `https://angeloospanhol-oss.github.io/Five_Studio/`.

`robots.txt` e `sitemap.xml` já apontam para esse endereço. Depois da publicação, adicione o site ao Google Search Console e envie o sitemap. A inclusão nos resultados pode levar tempo e não é garantida. Para usar outro domínio no futuro, atualize os endereços em `index.html`, `privacidade.html`, `termos.html`, `robots.txt` e `sitemap.xml`.

## Antes de divulgar
1. **Formulário de contato:** crie um formulário em um serviço como Formspree e cole o endereço em `FORM_ENDPOINT` no `config.js`. Sem isso, o formulário abre o app de e-mail do visitante.
2. **Analytics:** crie uma propriedade no Google Analytics 4 e cole o ID (`G-XXXXXXXXXX`) em `ANALYTICS_ID`. Ele só carrega se o visitante aceitar os cookies.
3. **WhatsApp:** preencha `WHATSAPP_NUMBER` (ex.: `"5549999999999"`) para o botão aparecer.
4. **Anti-spam extra (opcional):** crie um site no Cloudflare Turnstile e cole só a chave pública em `TURNSTILE_SITE_KEY`.
5. **Textos legais:** revise `privacidade.html` e `termos.html` antes da divulgação.

## HTTPS forçado
- Apache/cPanel (Hostinger, Locaweb etc.): use o `.htaccess` (já redireciona e adiciona cabeçalhos de segurança).
- Netlify / Vercel / Cloudflare Pages: HTTPS é automático; use `netlify.toml` ou `vercel.json` para os cabeçalhos.
- GitHub Pages: ative "Enforce HTTPS" em Settings → Pages.
O `force-https.js` é só um reforço.

## Segurança: nada secreto no front-end
Tudo que está em HTML/JS/CSS é visível para qualquer pessoa. Por isso:
- A antiga área administrativa (com senha dentro do código) foi **removida**.
- `config.js` só pode ter identificadores públicos. Chaves secretas (ex.: do Turnstile, do serviço de e-mail) ficam no painel do serviço, nunca no site.
- A política de segurança (CSP) nos arquivos de servidor libera só Google Analytics, Google Fonts, Formspree e Turnstile. Se usar outro serviço, adicione o domínio dele em `connect-src`.

## Portfólio (carrossel)
Edite a lista `PORTFOLIO` em `script.js`. Coloque as fotos em `cards/`, em **.webp ou .jpg comprimido (até ~200 KB)**, e sempre preencha `alt` descrevendo a imagem:
`{ name: "Café Central", description: "Cafeteria", category: "comida", image: "cards/cafe.webp", alt: "Café e doces do Café Central" }`
Quando existir ao menos um trabalho real, os exemplos coloridos somem.

## Depois de publicar
- Teste em PageSpeed Insights (pagespeed.web.dev) e confira se o domínio abre com cadeado (HTTPS).
- Envie `sitemap.xml` no Google Search Console.
- Teste o formulário e o banner de cookies (aceitar / recusar / reabrir pelo botão "Cookies" do rodapé).
