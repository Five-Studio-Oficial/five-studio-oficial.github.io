# FIVE STUDIO — site institucional (protótipo)

## Como visualizar
1. Extraia o arquivo ZIP.
2. Abra `index.html` em um navegador moderno.

## Como configurar o WhatsApp
Abra `script.js` e substitua:
`const WHATSAPP_NUMBER = "";`
pelo número da empresa com código do país + DDD, somente números. Exemplo ilustrativo: `const WHATSAPP_NUMBER = "5549999999999";`

## Área administrativa — importante
A senha `five-demo` e os cadastros deste protótipo são apenas demonstração no navegador. Não há autenticação real nem banco de dados compartilhado; não publique assim como área administrativa segura. Antes de colocar em produção, conecte a área administrativa a autenticação no servidor e a um banco de dados (por exemplo, Supabase/Firebase) e proteja as operações no backend.

Os clientes cadastrados no protótipo ficam salvos apenas no armazenamento local do navegador que o cadastrou. Para publicar os mesmos clientes para todos os visitantes, é preciso configurar o banco de dados.

## Portfólio (carrossel)
Em `script.js`, a lista `PORTFOLIO` controla os cards. Coloque as fotos em `cards/` e adicione itens como:
`{ name: "Café Central", description: "Cafeteria", category: "comida", image: "cards/cafe.jpg" }`
O fundo da seção muda de cor conforme o card que está no centro. Categorias: `comida`, `moda`, `beleza`, `tecnologia`, `natureza`, `outros` ou `auto` (pega a cor da foto). Ao adicionar um item real, os exemplos somem. A velocidade fica em `CAROUSEL_SPEED`.

## Estrutura
- `index.html` — conteúdo do site
- `styles.css` — visual responsivo
- `script.js` — botão de contato e funcionalidades demonstrativas
- `cards/Logo_Five_Studio.jpg` — logo (usada no cabeçalho, no início, no ícone da aba e no carrossel)
