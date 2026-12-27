const projectUrl = "https://github.com/ansch38/teachershelper";
// Neueste Version zuerst. Die Infoseite und die Releaseprüfung nutzen diesen Eintrag.
const projectHistory = [
    {
        version: "0.9.0",
        date: "2026-12-27",
        features: ["Die Materialauswahl lässt sich direkt auf dem Dashboard leeren."],
        improvements: ["Die Einstellungen öffnen sich am Zahnrad. Die Kopfzeile hat mehr Platz für die Bedienelemente.", "Die Infoseite zeigt nur noch die aktuelle Version."]
    },
    {
        version: "0.8.0",
        date: "2026-12-23",
        features: ["Am letzten Schultag vor den Ferien zeigt das Dashboard den Button „Ferien“ mit einem bunten Drachen und dem Gruß „Schöne Ferien!“."],
        improvements: ["Die App berücksichtigt Wochenenden und gemeldete Feiertage im Bundesland aus den Stundenplaneinstellungen."]
    },
    {
        version: "0.7.0",
        date: "2026-12-22",
        features: ["Der neue Button „Weihnachtsferien“ zeigt einen geschmückten Tannenbaum mit Weihnachts- und Neujahrsgruß. „Schulschluss“ zeigt weiterhin den Rucksack."]
    },
    {
        version: "0.6.1",
        date: "2026-12-21",
        improvements: [
            "Die Menüs von Timer und Stoppuhr öffnen sich direkt an der jeweiligen Anzeige.",
            "Beide Zeitanzeigen und die vier Dashboard-Aktionen verwenden in jedem Farbschema einheitliche Farben."
        ]
    },
    {
        version: "0.6.0",
        date: "2026-12-21",
        features: ["Timer und Stoppuhr lassen sich auf dem Dashboard gleichzeitig anzeigen und getrennt bedienen."]
    },
    {
        version: "0.5.2",
        date: "2026-12-20",
        improvements: ["Links stehen Termine und Stundenplan untereinander, in der Mitte die Materialien und rechts Datum und Wetter."]
    },
    {
        version: "0.5.1",
        date: "2026-12-20",
        fixes: ["Auf dem Dashboard stehen die nächsten Termine links, die Materialien in der Mitte und der Stundenplan rechts."]
    },
    {
        version: "0.5.0",
        date: "2026-12-20",
        features: ["Die ausgewählten Materialien erscheinen auch auf dem Dashboard. In Stufe 4 siehst du nur die Wörter, sonst auch die Bilder."],
        improvements: ["Stundenplan und Materialien bekommen jeweils 40 Prozent der Breite. Die nächsten Termine stehen kompakt rechts."]
    },
    {
        version: "0.4.0",
        date: "2026-12-20",
        features: [
            "Für Pause, Frühstück und Schulschluss gibt es auf dem Dashboard eigene Bilder.",
            "Die Zahl des Tages bietet fünf Aufgaben pro Grundrechenart.",
            "Vier neue Farbschemata bringen kräftigere Farben in die App."
        ],
        improvements: ["Die Materialliste zeigt in Stufe 4 nur Wörter und sonst zusätzlich Bilder. Die Auswahl lässt sich dezenter ausblenden."]
    },
    {
        version: "0.3.0",
        date: "2026-12-19",
        features: [
            "Unter Einstellungen kannst du Klassen, Kalender und Stundenpläne als Datei sichern und wiederherstellen.",
            "Beim Öffnen und nach Änderungen an Klassen oder Stundenplänen erinnert dich die App an die Datensicherung."
        ],
        improvements: ["Auf dem Dashboard kannst du direkt die erste Klasse anlegen."]
    },
    {
        version: "0.2.0",
        date: "2026-12-19",
        features: ["Der Lehrerhelfer lässt sich als Web-App zum Home-Bildschirm hinzufügen und nach der Einrichtung offline öffnen."],
        improvements: ["Die Einstellungen zeigen, ob die App offline bereit ist und ob ein Update vorliegt."]
    },
    {
        version: "0.1.0",
        archived: true,
        date: "2026-12-18",
        features: [
            "Das Dashboard zeigt den heutigen Unterricht, kommende Termine und einen laufenden Timer. Das Ruhebild lässt sich mit einem Klick einblenden.",
            "Unter Einstellungen → Klassenverwaltung legst du Klassenlisten und Stundenpläne mit Pausen, Vertretungen und Schulferien an.",
            "Das Glücksrad übernimmt auf Wunsch die anwesenden Kinder der gewählten Klasse.",
            "Die Zahl des Tages bietet für die Stufen 1 bis 4 jeweils drei Fakten und fünf Rechenaufgaben."
        ],
        improvements: [
            "Ein Rahmen kennzeichnet in der Kompaktansicht die aktuelle Unterrichtsstunde.",
            "Vier Farbschemata und die lokal eingebundene Schrift Quicksand stehen zur Verfügung."
        ],
        fixes: [
            "Die heutige Anwesenheitsliste wechselt um Mitternacht zum neuen Tag. Frühere Tage bleiben beim Bearbeiten geöffnet."
        ]
    }
];

const currentVersion = projectHistory[0].version;

function releaseEntry({ version, archived, date, features, improvements, fixes }) {
    const title = `Version <strong id="app-version">${version}</strong>`;
    const development = version?.endsWith("-dev");
    const path = "releases/tag/v" + version;
    const groups = [
        ["Neue Funktionen", features],
        ["Verbesserungen", improvements],
        ["Fehlerkorrekturen", fixes]
    ];
    const formatted = new Date(date + "T12:00:00").toLocaleDateString("de-DE", { dateStyle: "long" });
    return `<article>
        <h4>${development ? title + " (in Entwicklung)" : archived ? title + " (Archiv)" :
            `<a href="${projectUrl}/${path}" target="_blank" rel="noopener noreferrer">${title}</a>`}
            · <time datetime="${date}">${formatted}</time></h4>
        ${groups.filter(([, items]) => items?.length).map(([title, items]) => `
            <h5>${title}</h5>
            <ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>
        `).join("")}
    </article>`;
}

function renderAbout() {
    return `<div class="about">
        <h2>Über den Lehrerhelfer</h2>
        <section class="card">
            <h3>Unterricht planen und begleiten</h3>
            <p>Mit dem Lehrerhelfer verwaltest du Klassen, Anwesenheiten und Stundenpläne.
            Auf dem Dashboard siehst du den heutigen Unterricht und die nächsten Termine.
            Für die Arbeit mit der Klasse stehen dir unter anderem die Zahl des Tages,
            das Glücksrad und der Timer zur Verfügung.</p>
            <p>Deine Einträge bleiben im lokalen Browserspeicher auf diesem Gerät.</p>
            <p><a href="${projectUrl}"
                target="_blank" rel="noopener noreferrer">Projekt auf GitHub öffnen</a></p>
            <p><a href="LICENSE">MIT-Lizenz</a> · <a href="assets/fonts/OFL.txt">Schriftlizenz für Quicksand</a></p>
        </section>
        <section class="card">
            <h3>Releaseinformationen</h3>
            ${releaseEntry(projectHistory[0])}
        </section>
    </div>`;
}
