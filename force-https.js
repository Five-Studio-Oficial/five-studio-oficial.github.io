// Redireciona para HTTPS quando o site é aberto por http:// (exceto em testes locais).
// O redirecionamento principal deve ser feito no servidor (veja README); este é um reforço.
(function () {
  var h = location.hostname;
  var local = h === "localhost" || h === "127.0.0.1" || h === "[::1]" || h === "";
  if (location.protocol === "http:" && !local) {
    location.replace("https://" + location.host + location.pathname + location.search + location.hash);
  }
})();

// Marca que o JavaScript está ativo (usado pelas animações de entrada no CSS).
document.documentElement.classList.add("js");
