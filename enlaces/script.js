const shareButton = document.querySelector('#share');
const shareStatus = document.querySelector('#share-status');
const fallback = document.querySelector('#copy-fallback');
const urlField = document.querySelector('#page-url');
document.querySelector('#year').textContent = new Date().getFullYear();
shareButton.addEventListener('click', async () => {
  const url = window.location.href.split('#')[0];
  shareStatus.textContent = '';
  if (window.location.protocol === 'file:') {
    shareStatus.textContent = 'Para compartir este enlace, abre la página desde el sitio publicado.';
    return;
  }
  try {
    if (navigator.share) {
      await navigator.share({ title: 'Dos Con Hilo · Nuestros enlaces', text: 'Un poquito de hilo, muchísimo amor. Conoce nuestras creaciones.', url });
      return;
    }
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(url);
    shareStatus.textContent = 'Enlace copiado. ¡Compártelo con quien quieras!';
  } catch (error) {
    if (error.name === 'AbortError') return;
    fallback.hidden = false;
    urlField.value = url;
    urlField.focus();
    urlField.select();
    shareStatus.textContent = 'Puedes copiar el enlace de abajo.';
  }
});
