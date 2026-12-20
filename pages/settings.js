const themes = [
    ["coast", "Küste", "#375d55", "#dce7ec", "#f8f6f0", "#e6eef1"],
    ["forest", "Wald", "#365534", "#d4e5cf", "#f5f8ee", "#e4efdf"],
    ["lavender", "Lavendel", "#564378", "#e2d9ef", "#faf7ff", "#eee8fa"],
    ["clay", "Terrakotta", "#793e30", "#f2d8ca", "#fff8f1", "#fae8dc"],
    ["ocean", "Ozeanblau", "#123aab", "#8ddcff", "#f0faff", "#caecff"],
    ["berry", "Himbeere", "#940054", "#ffa0cd", "#fff4fb", "#ffdaef"],
    ["lime", "Limette", "#195628", "#b4ee56", "#f9fff0", "#def9ad"],
    ["sun", "Sonnengelb", "#803000", "#ffce35", "#fffaf0", "#ffe99f"]
];

function applyTheme(id) {
    const [key, , pine, sidebar, paper, mist] = themes.find(theme => theme[0] === id) || themes[0];
    const root = document.documentElement;
    root.dataset.theme = key;
    for (const [name, color] of Object.entries({ pine, sidebar, paper, mist })) {
        root.style.setProperty("--" + name, color);
    }
}

function renderSettings() {
    return `<h2>Einstellungen</h2>
        <section class="card planner" aria-labelledby="management-title">
            <h3 id="management-title">Klassenverwaltung</h3>
            <div class="tools">
                <button data-section="classes">Klassenlisten</button>
                <button data-section="timetable">Stundenplan</button>
            </div>
        </section>
        <section class="card planner" aria-labelledby="backup-title">
            <h3 id="backup-title" tabindex="-1">Datensicherung</h3>
            <p>Die Datei enthält Klassenlisten mit Namen, Termine und Stundenpläne mit Pausen und Ausnahmen. Anwesenheiten und persönliche Einstellungen bleiben im Browser.</p>
            <p>Die Datei ist unverschlüsselt. Bewahre sie geschützt auf. Auf dem iPad kannst du sie in „Dateien“ unter „Auf meinem iPad“ sichern.</p>
            <div class="tools">
                <button id="backup-save">Sicherung erstellen</button>
                <button id="backup-load">Sicherung laden</button>
                <input type="file" id="backup-file" accept=".json,application/json" hidden>
            </div>
            <p id="backup-status" role="status"></p>
        </section>
        <section class="card planner offline-settings">
            <h3>Web-App und Offlinebetrieb</h3>
            <p id="offline-state" role="status"></p>
            <div class="tools">
                <button id="check-update" hidden>Nach Updates suchen</button>
                <button id="apply-update" hidden>Neue Version laden</button>
            </div>
            <p>Auf dem iPad in Safari „Teilen“ und „Zum Home-Bildschirm“ wählen. „Als Web-App öffnen“ aktivieren und hinzufügen. Die App beim ersten Start mit Internet öffnen und hier die Offline-Bereitschaft prüfen.</p>
            <p>Einträge bleiben im jeweiligen Browserspeicher. Eine neue Adresse oder Installation kann mit leeren Listen starten. Der Offline-Speicher ist keine Datensicherung. Für aktuelle Ferienzeiten ist Internet erforderlich.</p>
        </section>
        <section class="card appearance">
            <h3>Darstellung</h3>
            <fieldset>
                <legend>Farbschema</legend>
                ${themes.map(([id, name, accent, sidebar, paper]) => `
                    <label>
                        <input type="radio" name="theme" value="${id}"
                            ${document.documentElement.dataset.theme === id ? "checked" : ""}>
                        ${name}
                        <span style="background: linear-gradient(90deg, ${accent} 33%, ${sidebar} 33% 67%, ${paper} 67%)"></span>
                    </label>`).join("")}
            </fieldset>
            <p role="status"></p>
        </section>`;
}

function initSettings() {
    initBackup();
    initOfflineSettings();
    const panel = document.querySelector(".appearance");
    panel.onchange = event => {
        const id = event.target.value;
        applyTheme(id);
        const status = panel.querySelector("[role=status]");
        try {
            saveData("theme", id);
            status.textContent = "";
        } catch {
            status.textContent = "Das Farbschema konnte nur für diese Sitzung übernommen werden.";
        }
    };
}
