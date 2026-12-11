const status = document.querySelector("#status");
const error = document.querySelector("#error");
let tabId;

function render(mode) {
  const labels = { off: "Inactivo", smart: "Activo: selección inteligente", free: "Activo: selección libre" };
  status.textContent = labels[mode];
  status.classList.toggle("active", mode !== "off");
  document.querySelectorAll("button[data-mode]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.mode === mode);
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  });
}

async function initialize() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id) throw new Error("No hay una pestaña disponible.");
    tabId = tab.id;
    await chrome.scripting.executeScript({ target: { tabId }, files: ["content.js"] });
    const response = await chrome.tabs.sendMessage(tabId, { type: "get-mode" });
    render(response.mode);
  } catch (exception) {
    status.textContent = "No disponible";
    error.textContent = "No se puede usar en esta página. Prueba en una página web normal.";
    document.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  }
}

document.querySelectorAll("button[data-mode]").forEach((button) => {
  button.addEventListener("click", async () => {
    if (!tabId) return;
    try {
      const { mode } = await chrome.tabs.sendMessage(tabId, { type: "set-mode", mode: button.dataset.mode });
      await chrome.action.setBadgeBackgroundColor({ tabId, color: mode === "free" ? "#2563eb" : "#16835d" });
      await chrome.action.setBadgeText({ tabId, text: mode === "off" ? "" : mode === "free" ? "LIB" : "ON" });
      render(mode);
      error.textContent = "";
    } catch (exception) {
      error.textContent = "No se pudo cambiar el modo. Recarga la página y vuelve a intentarlo.";
    }
  });
});

initialize();
