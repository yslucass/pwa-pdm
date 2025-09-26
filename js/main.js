// Registro do service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => {
        console.log('Service Worker registrado com sucesso:', reg.scope);
      })
      .catch(err => {
        console.error('Erro ao registrar Service Worker:', err);
      });
  });
}

// (Opcional) Exemplo de handler para evento de beforeinstallprompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  // aqui você pode mostrar um botão "Instalar" na UI
  // quando o usuário clicar, execute:
  // deferredPrompt.prompt();
  // const choiceResult = await deferredPrompt.userChoice;
});
