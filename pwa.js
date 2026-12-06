(() => {
  const status = document.getElementById('pwaStatus');
  const install = document.getElementById('installApp');
  const help = document.getElementById('installHelp');
  let deferredPrompt = null;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) help.textContent = 'Je gebruikt Mijn leefstijl als geïnstalleerde app.';
  else help.textContent = 'iPhone: open in Safari → Deel → Zet op beginscherm. Android/desktop: gebruik App installeren in het browsermenu als dit beschikbaar is.';
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); deferredPrompt = event; install.hidden = false;
  });
  install.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    try { await deferredPrompt.prompt(); await deferredPrompt.userChoice; }
    finally { deferredPrompt = null; install.hidden = true; }
  });
  window.addEventListener('appinstalled', () => { install.hidden = true; help.textContent = 'De app is geïnstalleerd.'; });
  if (!('serviceWorker' in navigator) || !window.isSecureContext || location.protocol === 'file:') {
    status.textContent = 'Voor installatie en offline gebruik: open de app via HTTPS of localhost.';
    return;
  }
  navigator.serviceWorker.register('./service-worker.js').then(async registration => {
    await navigator.serviceWorker.ready;
    status.textContent = 'Offline gebruik is beschikbaar. Je gegevens blijven op dit apparaat.';
    if (registration.waiting) status.textContent += ' Update klaar: sluit alle appvensters en open opnieuw.';
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      if (worker) worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) status.textContent = 'Update klaar: sluit alle appvensters en open opnieuw.';
      });
    });
  }).catch(() => { status.textContent = 'Offline ondersteuning kon niet worden ingesteld. Controleer je verbinding en herlaad.'; });
})();
