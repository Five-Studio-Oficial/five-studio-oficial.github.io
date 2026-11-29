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

## Antes de publicar (obrigatório)
1. **Domínio:** troque `https://SEU-DOMINIO.com.br` pelo endereço real em `index.html`, `privacidade.html`, `termos.html`, `robots.txt` e `sitemap.xml` (localizar e substituir em todos os arquivos).
2. **Formulário de contato:** crie um formulário em um serviço como Formspree e cole o endereço em `FORM_ENDPOINT` no `config.js`. Sem isso, o formulário abre o app de e-mail do visitante.
3. **Analytics:** crie uma propriedade no Google Analytics 4 e cole o ID (`G-XXXXXXXXXX`) em `ANALYTICS_ID`. Ele só carrega se o visitante aceitar os cookies.
4. **WhatsApp:** preencha `WHATSAPP_NUMBER` (ex.: `"5549999999999"`) para o botão aparecer.
5. **Anti-spam extra (opcional):** crie um site no Cloudflare Turnstile e cole só a chave pública em `TURNSTILE_SITE_KEY`.
6. **Textos legais:** peça a um advogado para revisar `privacidade.html` e `termos.html` e, se tiverem CNPJ, razão social e endereço, acrescente.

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
