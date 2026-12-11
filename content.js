(() => {
  const key = "__ocultarElementosExtension";
  if (window[key]) return;

  const candidates = 'nav, dialog, [role="dialog"], [role="alertdialog"], [aria-modal="true"], [class*="modal" i], [id*="modal" i], [class*="popup" i], [id*="popup" i], [class*="overlay" i], [id*="overlay" i], [class*="advert" i], [id*="advert" i], [class*="newsletter" i], [id*="newsletter" i], [class*="cookie" i], [id*="cookie" i]';
  const backdropSelector = '[class*="backdrop" i], [id*="backdrop" i], [class*="overlay" i], [id*="overlay" i], [class*="scrim" i], [id*="scrim" i]';
  let mode = "off";
  let highlighted = null;
  const style = document.createElement("style");
  style.textContent = '.ocultar-elementos-resaltado { outline: 3px solid #e53935 !important; outline-offset: -3px !important; cursor: crosshair !important; }';
  (document.head || document.documentElement).appendChild(style);

  function select(event) {
    const path = event.composedPath().filter((item) => item instanceof Element);
    if (mode === "free") return path.find((item) => item !== document.documentElement && item !== document.body);
    return path.find((item) => item.matches(candidates));
  }

  function highlight(element) {
    if (highlighted === element) return;
    if (highlighted) highlighted.classList.remove("ocultar-elementos-resaltado");
    highlighted = element;
    if (highlighted) highlighted.classList.add("ocultar-elementos-resaltado");
  }

  function hide(element) {
    const isDialog = element.matches('dialog, [role="dialog"], [role="alertdialog"], [aria-modal="true"], [class*="modal" i], [id*="modal" i], [class*="popup" i], [id*="popup" i]');
    if (element instanceof HTMLDialogElement && element.open) element.close();
    element.style.setProperty("display", "none", "important");

    if (!isDialog) return;
    document.querySelectorAll(backdropSelector).forEach((backdrop) => {
      if (backdrop.contains(element) || element.contains(backdrop)) return;
      const computed = getComputedStyle(backdrop);
      const rect = backdrop.getBoundingClientRect();
      if ((computed.position === "fixed" || computed.position === "absolute") &&
          rect.width >= window.innerWidth * 0.8 && rect.height >= window.innerHeight * 0.8) {
        backdrop.style.setProperty("display", "none", "important");
      }
    });
    for (const root of [document.documentElement, document.body]) {
      if (!root) continue;
      const computed = getComputedStyle(root);
      if (["hidden", "clip"].includes(computed.overflowY)) {
        root.style.setProperty("overflow-y", "auto", "important");
      }
    }
  }

  document.addEventListener("pointerover", (event) => {
    if (mode !== "off") highlight(select(event));
  }, true);
  document.addEventListener("click", (event) => {
    if (mode === "off") return;
    const element = select(event);
    if (!element) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (window.confirm("¿Seguro que quieres ocultar este elemento?")) {
      highlight(null);
      hide(element);
    }
  }, true);

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "get-mode") sendResponse({ mode });
    if (message.type === "set-mode" && ["off", "smart", "free"].includes(message.mode)) {
      mode = message.mode;
      highlight(null);
      sendResponse({ mode });
    }
  });
  window[key] = true;
})();
