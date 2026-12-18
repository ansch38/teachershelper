let webAppRegistration;
let offlineMessage = "Offlinebetrieb benötigt HTTPS oder localhost. Eine lokal geöffnete Datei erhält keine automatischen Updates.";

function updateOfflineStatus(message) {
    offlineMessage = message;
    const status = document.getElementById("offline-state");
    if (status) {
        status.textContent = message;
        document.getElementById("check-update").hidden = !webAppRegistration;
        document.getElementById("apply-update").hidden = !webAppRegistration?.waiting;
    }
}

function initOfflineSettings() {
    updateOfflineStatus(offlineMessage);
    document.getElementById("apply-update").onclick = applyWebAppUpdate;
    document.getElementById("check-update").onclick = async () => {
        try {
            updateOfflineStatus("Suche nach Updates …");
            await webAppRegistration.update();
            if (!webAppRegistration.installing && !webAppRegistration.waiting) {
                updateOfflineStatus("Offline bereit. Keine neue Version gefunden.");
            } else if (webAppRegistration.waiting) {
                updateOfflineStatus("Eine neue Version ist verfügbar.");
            }
        } catch {
            updateOfflineStatus("Updateprüfung fehlgeschlagen. Bitte die Internetverbindung prüfen.");
        }
    };
}

function applyWebAppUpdate() {
    const worker = webAppRegistration?.waiting;
    if (!worker || !confirm("Jetzt neu laden? Laufende Timer und ungespeicherte Eingaben gehen dabei verloren.")) return;
    navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true });
    worker.postMessage("activate-update");
}

async function registerWebApp() {
    if (location.protocol === "file:" || !window.isSecureContext) return;
    if (!("serviceWorker" in navigator)) {
        updateOfflineStatus("Dieser Browser unterstützt den Offlinebetrieb nicht.");
        return;
    }
    const notice = document.getElementById("update-notice");
    document.getElementById("install-update").onclick = applyWebAppUpdate;
    document.getElementById("later-update").onclick = () => notice.hidden = true;
    function offerUpdate() {
        notice.hidden = false;
        updateOfflineStatus("Eine neue Version ist verfügbar.");
    }
    function watchInstall(worker) {
        if (!worker) return;
        worker.addEventListener("statechange", () => {
            if (worker.state === "installed" && webAppRegistration.active) offerUpdate();
            if (worker.state === "activated") {
                notice.hidden = true;
                updateOfflineStatus("Offline bereit.");
            }
            if (worker.state === "redundant") updateOfflineStatus("Die neue Version konnte nicht gespeichert werden.");
        });
    }
    updateOfflineStatus("Offlinebetrieb wird eingerichtet …");
    try {
        webAppRegistration = await navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" });
        const registration = webAppRegistration;
        registration.onupdatefound = () => watchInstall(registration.installing);
        watchInstall(registration.installing);
        if (registration.waiting) offerUpdate();
        else if (registration.active) updateOfflineStatus("Offline bereit.");
    } catch {
        updateOfflineStatus("Offlinebetrieb konnte nicht eingerichtet werden. Bitte bei bestehender Verbindung erneut öffnen.");
    }
}

registerWebApp();
