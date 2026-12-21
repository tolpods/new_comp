/* Small site helpers: back-to-top, offline notice. */
const top = document.getElementById('totop');
if (top) {
  addEventListener('scroll', () => top.classList.toggle('on', scrollY > 700), { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
}
function offlineBar() {
  let bar = document.getElementById('offbar');
  if (navigator.onLine) { bar && bar.remove(); return; }
  if (bar) return;
  bar = document.createElement('div'); bar.id = 'offbar'; bar.setAttribute('role', 'status');
  bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:200;background:#d8b98a;color:#232b1f;padding:8px 16px;text-align:center;font:600 .85rem system-ui';
  bar.textContent = 'You are offline. This page still works; forms will send once you are back online.';
  document.body.prepend(bar);
}
addEventListener('online', offlineBar); addEventListener('offline', offlineBar); offlineBar();

/* hero picture is optional: drop it if it failed to load (inline handlers are blocked by the security policy) */
const poster = document.querySelector("img.poster");
if (poster) { const drop = () => poster.remove(); poster.addEventListener("error", drop); if (poster.complete && !poster.naturalWidth) drop(); }
