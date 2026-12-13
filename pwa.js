(() => {
  "use strict";

  const VERSION_KEY = "sunvale-shop-tycoon-app-version";
  let deferredInstallPrompt = null;
  let registration = null;
  let updateAvailable = false;
  let installed = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  const action = document.createElement("button");
  action.type = "button";
  action.setAttribute("aria-live", "polite");
  action.setAttribute("aria-label", "Install or update Shop Tycoon");
  Object.assign(action.style, {
    display: "none",
    position: "fixed",
    right: "max(16px, env(safe-area-inset-right))",
    bottom: "max(16px, env(safe-area-inset-bottom))",
    zIndex: "10000",
    border: "1px solid rgba(255,255,255,.24)",
    borderRadius: "999px",
    padding: "11px 17px",
    background: "rgba(15,23,42,.94)",
    color: "#fff",
    font: "600 13px system-ui, sans-serif",
    boxShadow: "0 8px 28px rgba(2,6,23,.26)",
    cursor: "pointer",
    backdropFilter: "blur(12px)"
  });
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(action));
  if (document.body) document.body.appendChild(action);

  function safeToPrompt() {
    return document.body?.dataset?.state !== "playing";
  }

  function renderAction() {
    const shouldShow = updateAvailable ? safeToPrompt() : Boolean(deferredInstallPrompt && !installed && safeToPrompt());
    action.style.display = shouldShow ? "block" : "none";
    action.textContent = updateAvailable ? "Update Shop Tycoon" : "Install Shop Tycoon";
  }

  async function checkVersion() {
    try {
      const response = await fetch("/api/version", { cache: "no-store", credentials: "same-origin" });
      if (!response.ok) return;
      const data = await response.json();
      if (!data || typeof data.version !== "string" || !data.version) return;
      const previous = localStorage.getItem(VERSION_KEY);
      if (previous && previous !== data.version) {
        updateAvailable = true;
        renderAction();
      }
      localStorage.setItem(VERSION_KEY, data.version);
    } catch {
      // Version checks are best-effort; the installed app must still launch.
    }
  }

  action.addEventListener("click", async () => {
    if (updateAvailable) {
      try {
        if (registration) await registration.update();
        const waiting = registration?.waiting;
        if (waiting) {
          waiting.postMessage({ type: "SKIP_WAITING" });
        } else {
          window.location.reload();
        }
      } catch {
        window.location.reload();
      }
      return;
    }

    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const result = await deferredInstallPrompt.userChoice.catch(() => null);
    if (result?.outcome === "accepted") {
      installed = true;
      deferredInstallPrompt = null;
      renderAction();
    }
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    renderAction();
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    deferredInstallPrompt = null;
    renderAction();
  });

  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", async () => {
      try {
        registration = await navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" });
        await registration.update();
        if (registration.waiting && navigator.serviceWorker.controller) {
          updateAvailable = true;
          renderAction();
        }
        registration.addEventListener("updatefound", () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener("statechange", () => {
            if (worker.state === "installed" && navigator.serviceWorker.controller) {
              updateAvailable = true;
              renderAction();
            }
          });
        });
        navigator.serviceWorker.addEventListener("controllerchange", () => window.location.reload());
      } catch (error) {
        console.warn("Shop Tycoon offline shell registration failed:", error);
      }
    });
  }

  const stateObserver = new MutationObserver(renderAction);
  stateObserver.observe(document.body, { attributes: true, attributeFilter: ["data-state"] });
  void checkVersion();
  window.addEventListener("focus", () => {
    void checkVersion();
    registration?.update().catch(() => {});
  });
  window.addEventListener("online", () => void checkVersion());
  window.setInterval(() => void checkVersion(), 5 * 60 * 1000);
})();
