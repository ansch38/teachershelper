function showStorageNotice() {
    const app = document.getElementById("app");
    document.getElementById("storage-notice")?.remove();
    const notice = document.createElement("aside");
    notice.id = "storage-notice";
    notice.className = "planner";
    notice.setAttribute("aria-label", "Hinweis zur Datensicherung");
    notice.innerHTML = `<div role="status"><strong>Nur in diesem Browser gespeichert.</strong>
        Beim Löschen der Websitedaten können deine Einträge verloren gehen. Sichere sie vorher.
        Danach kannst du sie unter „Einstellungen → Sicherung laden“ wiederherstellen.</div>
        <div class="tools"><button>Zur Datensicherung</button><button>Schließen</button></div>`;
    const [open, close] = notice.querySelectorAll("button");
    open.onclick = () => {
        showPage("settings");
        document.getElementById("backup-title").focus();
    };
    close.onclick = () => notice.remove();
    app.prepend(notice);
}

function backupKeys() {
    return Object.keys(localStorage).filter(key =>
        /^(school\.(classes|current)$|calendar\.|classPlan\.|timetable\.|exception\.)/.test(key));
}

function backupDate(day) {
    return /^\d{4}-\d{2}-\d{2}$/.test(day) && localDay(new Date(day + "T12:00:00")) === day;
}

function validBackupTimes(value) {
    const legacy = Array.isArray(value);
    const times = legacy ? value : value.times;
    const validPair = pair => Array.isArray(pair) && pair.length === 2 &&
        pair.every(time => typeof time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(time)) &&
        pair[0] < pair[1];
    if (!Array.isArray(times) || times.length !== sampleTimes.length ||
        !times.every((pair, i) => validPair(pair) && (!i || pair[0] >= times[i-1][1]))) return false;
    return legacy || (Array.isArray(value.settings) && value.settings.length === times.length - 1 &&
        value.settings.every((pause, i) => pause === "auto" || pause === "none" ||
            (validPair(pause) && pause[0] >= times[i][1] && pause[1] <= times[i+1][0])));
}

function validateBackup(file) {
    const check = valid => {
        if (!valid) throw new Error("Ungültige Sicherung");
    };
    check(file.format === "Lehrerhelfer" && file.version === 1 && backupDate(file.date));
    const data = file.data;
    const groups = data["school.classes"];
    check(Array.isArray(groups));
    const ids = new Set();
    function checkPersonEntry(item, used) {
        check(typeof item.id === "string" && /^[\w-]+$/.test(item.id) && !used.has(item.id));
        check(typeof item.name === "string" && item.name.trim());
        used.add(item.id);
    }
    for (const group of groups) {
        checkPersonEntry(group, ids);
        check([undefined, null, 1, 2, 3, 4].includes(group.grade) && Array.isArray(group.children));
        const children = new Set();
        for (const child of group.children) checkPersonEntry(child, children);
    }
    const knownClass = id => id === "" || ids.has(id);
    check(knownClass(data["school.current"]));
    let events = 0;
    for (const [key, value] of Object.entries(data)) {
        if (key === "school.classes" || key === "school.current") continue;
        if (key.startsWith("calendar.")) {
            check(backupDate(key.slice(9)) && Array.isArray(value) &&
                value.every(entry => typeof entry === "string" && entry.trim()));
            events += value.length;
        } else if (key === "timetable.times") {
            check(validBackupTimes(value));
        } else if (key === "timetable.preferences") {
            check(["day", "week"].includes(value.view) && typeof value.holidays === "boolean" &&
                (value.region === "" && !value.holidays ||
                    typeof value.region === "string" && Object.hasOwn(federalStates, value.region)));
        } else {
            const match = /^(?:classPlan\.([\w-]+)\.)?(timetable|exception)\.([^.]+)\.([1-9]|10)$/.exec(key);
            check(match);
            const [, owner, type, day] = match;
            const once = type === "exception";
            check(!owner || ids.has(owner));
            check(once ? backupDate(day) : schoolDays.includes(day));
            if (once && value === false) continue;
            if (!owner && !once && typeof value === "string") continue;
            check(typeof value.text === "string" && (value.icon === undefined || typeof value.icon === "string") &&
                (value.classId === undefined || knownClass(value.classId)));
        }
    }
    return groups.length + " Klassen und " + events + " Termine";
}

function createBackup() {
    const data = {"school.classes": [], "school.current": ""};
    for (const key of backupKeys()) data[key] = JSON.parse(localStorage.getItem(key));
    const file = {format: "Lehrerhelfer", version: 1, date: localDay(new Date()), data};
    validateBackup(file);
    return file;
}

function restoreBackup(file) {
    const summary = validateBackup(file);
    if (!confirm("Sicherung vom " + file.date + " mit " + summary +
        " laden? Alle bisherigen Klassen, Termine und Stundenpläne werden ersetzt. " +
        "Anwesenheiten bleiben im Browser und sind nur mit den zugehörigen Klassen und Kindern abrufbar.")) return false;

    // Originalwerte unverändert vorhalten, auch wenn der Speicher beim Schreiben voll wird.
    const previous = backupKeys().map(key => [key, localStorage.getItem(key)]);
    const next = Object.entries(file.data).map(([key, value]) => [key, JSON.stringify(value)]);
    try {
        for (const [key] of previous) localStorage.removeItem(key);
        for (const [key, value] of next) localStorage.setItem(key, value);
    } catch {
        for (const [key] of next) localStorage.removeItem(key);
        for (const [key, value] of previous) localStorage.setItem(key, value);
        return "Speichern fehlgeschlagen. Die bisherigen Daten wurden wiederhergestellt.";
    }
    return true;
}

function initBackup() {
    const status = document.getElementById("backup-status");
    const input = document.getElementById("backup-file");
    document.getElementById("backup-save").onclick = () => {
        try {
            const file = createBackup();
            const link = document.createElement("a");
            link.href = URL.createObjectURL(new Blob([JSON.stringify(file)], {type: "application/json"}));
            link.download = "Lehrerhelfer-" + file.date + ".json";
            link.click();
            setTimeout(() => URL.revokeObjectURL(link.href), 60000);
            status.textContent = "Bitte prüfe, ob " + link.download + " auf deinem Gerät gespeichert wurde.";
        } catch {
            status.textContent = "Sicherung fehlgeschlagen. Bitte prüfe die gespeicherten Daten und den Browserzugriff.";
        }
    };
    document.getElementById("backup-load").onclick = () => input.click();
    input.onchange = async () => {
        const file = input.files[0];
        if (!file) return;
        input.value = "";
        let result;
        try {
            const content = JSON.parse(await file.text());
            if (!input.isConnected) return;
            result = restoreBackup(content);
        } catch {
            status.textContent = "Sicherung ungültig oder Speicherzugriff fehlgeschlagen. Bitte prüfe Datei und Datenbestand.";
            return;
        }
        if (result === true) {
            status.textContent = "Sicherung geladen. Klassen, Kalender und Stundenpläne wurden wiederhergestellt.";
            showStorageNotice();
        } else {
            status.textContent = result || "Abgebrochen. Deine Daten bleiben unverändert.";
        }
    };
}
