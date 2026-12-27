let dashboardClock;
const weatherOptions = ["☀️ Sonnig", "🌤️ Heiter", "☁️ Bewölkt", "🌧️ Regen", "⛈️ Gewitter", "🌨️ Schnee", "🌫️ Nebel", "💨 Windig"];
const seasons = ["🌷 Frühling", "🌻 Sommer", "🍂 Herbst", "⛄ Winter"];

function renderDashboard() {
    return `
        <header class="dashboard-heading">
            <div class="class-signals">
                <button id="quiet-button" aria-haspopup="dialog">Zu laut</button>
                ${["Pause", "Frühstück", "Schulschluss"].map(label =>
                    `<button data-signal="${label}" aria-haspopup="dialog">${label}</button>`).join("")}
                <button data-signal="Ferien" aria-haspopup="dialog" hidden>Ferien</button>
            </div>
            <div class="dashboard-time">
            <button id="dashboard-stopwatch" class="time-control" aria-haspopup="dialog" hidden></button>
            <button id="dashboard-timer" class="time-control" aria-haspopup="dialog" hidden></button>
            <time id="clock"></time>
            <button id="dashboard-gear" aria-label="Dashboard-Einstellungen"
                title="Dashboard-Einstellungen" aria-haspopup="dialog">⚙︎</button>
            </div>
        </header>
        <div class="planner">
            <dialog id="time-actions" aria-labelledby="time-title">
                <h3 id="time-title"></h3>
                <div class="tools">
                    <button class="accent" id="time-toggle"></button>
                    <button id="time-reset">Abbruch</button>
                    <button id="time-close">Schließen</button>
                </div>
            </dialog>
        </div>
        <label class="planner current-group">Aktuelle Klasse
            <select id="current-class"><option value="">Bitte eine Klasse auswählen</option></select>
        </label>
        <div class="planner" id="create-class-link" hidden>
            <button type="button">Klasse anlegen</button>
        </div>
        <dialog id="signal-screen" aria-labelledby="signal-title">
            <button type="button" aria-label="Bild schließen">
                <span></span>
                <strong id="signal-title"></strong>
                <small>Zum Schließen tippen</small>
            </button>
        </dialog>
        <dialog id="quiet-screen" aria-label="Bitte leise!">
            <button type="button" aria-label="Ruhebild schließen">
                <svg viewBox="0 0 480 300" role="img" aria-label="Ein kleiner Fuchs schläft unter dem Mond">
                    <path fill="#f3cf80" d="M92 25a43 43 0 1 0 49 64A45 45 0 0 1 92 25"/>
                    <g fill="#c59045">
                        <path id="spark" d="M0-13Q1-1 10 0Q1 1 0 13Q-1 1-10 0Q-1-1 0-13" transform="translate(165 54)"/>
                        <use href="#spark" x="238" y="46"/><use href="#spark" x="-112" y="101"/>
                    </g>
                    <ellipse cx="243" cy="266" rx="191" ry="19" fill="#bfd7c7"/>
                    <ellipse cx="298" cy="197" rx="112" ry="76" fill="#d77d50"/>
                    <path fill="#eb9258" d="M106 137Q89 90 101 62Q138 67 166 99Q193 91 222 99Q250 65 288 62Q299 95 281 140Q321 232 194 247Q66 232 106 137"/>
                    <path fill="#934837" d="M113 82Q111 106 119 121L149 106ZM276 82Q277 106 269 121L239 106Z"/>
                    <path fill="#fff3dc" d="M95 167Q152 153 194 201Q236 153 293 167Q290 238 194 247Q98 238 95 167"/>
                    <path d="M133 158q14 15 28 0M227 158q14 15 28 0" fill="none" stroke="#483635" stroke-width="6" stroke-linecap="round"/>
                    <path fill="#483635" d="M180 199Q194 193 208 199Q194 221 180 199"/>
                    <path fill="#f1a05f" d="M399 169Q460 284 241 274Q131 282 75 235Q146 245 207 224Q360 250 399 169"/>
                    <path fill="#fff3dc" d="M75 235Q140 245 207 224L190 242L216 244L194 255L211 274Q124 275 75 235"/>
                    <text x="313" y="99" fill="#375d55" font-size="32" font-weight="bold" transform="rotate(-12 313 99)">z Z</text>
                </svg>
                <strong>Bitte leise!</strong>
                <small>Zum Schließen tippen</small>
            </button>
        </dialog>
        <div class="planner">
            <dialog id="dashboard-options" aria-labelledby="dashboard-title">
                <form>
                    <h3 id="dashboard-title">Dashboard-Einstellungen</h3>
                    <label>Heutiger Stundenplan
                        <select name="schedule">
                            <option value="hidden">Ausgeblendet</option>
                            <option value="full">Ganzer Tag</option>
                            <option value="compact">Rund um die aktuelle Stunde</option>
                        </select>
                    </label>
                    <p role="alert"></p>
                    <div class="tools">
                        <button type="button">Abbrechen</button>
                        <button class="accent">Speichern</button>
                    </div>
                </form>
            </dialog>
        </div>
        <div class="day-panel">
            <div class="day-agenda">
                <section class="card upcoming">
                    <h3>Nächste Termine</h3>
                    <div id="upcoming-events"></div>
                </section>
                <section class="card" id="today-plan" hidden>
                    <h3>Stundenplan heute</h3>
                    <small></small>
                    <ol></ol>
                </section>
            </div>
            <section class="card" id="today-materials">
                <div class="material-heading planner">
                    <h3>Materialien</h3>
                    <button id="clear-dashboard-materials" aria-label="Materialauswahl leeren" disabled>Leeren</button>
                </div>
                <div id="material-error" role="alert"></div>
                <div class="selected-materials"></div>
            </section>
            <button type="button" class="card weather-card" aria-haspopup="dialog">
                <span>Datum &amp; Wetter</span>
                <strong id="weather"></strong>
                <span id="calendar"></span>
                <span id="season"></span>
                <small>✎ Bearbeiten</small>
            </button>
        </div>
        <p id="day-status" role="status"></p>
        <dialog id="day-editor" aria-labelledby="day-heading">
            <form>
                <h2 id="day-heading">Datum &amp; Wetter</h2>
                <fieldset>
                    <legend>Wie ist das Wetter?</legend>
                    ${weatherOptions.map((option, i) => `
                        <label><input type="radio" name="weather" value="${i}">${option}</label>
                    `).join("")}
                </fieldset>
                <fieldset>
                    <legend>🌍 Jahreszeit</legend>
                    ${seasons.map((item, i) => `
                        <label><input type="radio" name="season" value="${i}" required>${item}</label>
                    `).join("")}
                </fieldset>
                <div class="year-picker">
                    <button type="button" aria-label="Vorheriges Jahr">−</button>
                    <label>📅 Jahr <input type="number" name="year" required min="1" max="9999"></label>
                    <button type="button" aria-label="Nächstes Jahr">+</button>
                </div>
                <fieldset class="months">
                    <legend>Monat</legend>
                    ${Array.from({ length: 12 }, (_, i) => `
                        <label><input type="radio" name="month" value="${i + 1}" required>
                            ${new Date(2024, i, 1).toLocaleString("de-DE", { month: "long" })}</label>
                    `).join("")}
                </fieldset>
                <fieldset class="days">
                    <legend>Tag</legend>
                    ${Array.from({ length: 31 }, (_, i) => `
                        <label><input type="radio" name="day" value="${i + 1}" required>${i + 1}</label>
                    `).join("")}
                </fieldset>
                <p role="alert"></p>
                <footer>
                    <button type="button">Abbrechen</button>
                    <button type="submit">Speichern</button>
                </footer>
            </form>
        </dialog>
    `;
}

function localDay(now) {
    return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")].join("-");
}

function seasonFor(date) {
    const month = Number(date.slice(5, 7));
    return (Math.floor(month / 3) + 3) % 4;
}

function daysInMonth(year, month) {
    const date = new Date(0);
    date.setUTCFullYear(year, month, 0);
    return date.getUTCDate();
}

function openDashboardMenu(dialog, button) {
    // Auch beim Umbruch der Kopfzeile oder Ablauf des anderen Timers am Auslöser bleiben.
    function reposition() {
        if (!dialog.open || !dialog.isConnected) return;
        const anchor = button.getBoundingClientRect();
        const { width, height } = dialog.getBoundingClientRect();
        const gap = 8;
        const x = anchor.left + (anchor.width - width) / 2;
        const below = anchor.bottom + gap;
        const above = anchor.top - height - gap;
        const bottomLimit = document.documentElement.clientHeight - height - gap;
        const y = below > bottomLimit && above >= gap ? above : below;
        const left = Math.max(gap, Math.min(x, document.documentElement.clientWidth - width - gap));
        const top = Math.max(gap, Math.min(y, bottomLimit));
        dialog.style.left = left + "px";
        dialog.style.top = top + "px";
    }

    dialog.showModal();
    const observer = new ResizeObserver(reposition);
    observer.observe(document.getElementById("dashboard-timer"));
    observer.observe(document.querySelector(".dashboard-time"));
    observer.observe(document.querySelector(".dashboard-heading"));
    observer.observe(dialog);
    window.addEventListener("resize", reposition);
    document.getElementById("app").addEventListener("scroll", reposition);
    dialog.addEventListener("close", () => {
        observer.disconnect();
        window.removeEventListener("resize", reposition);
        document.getElementById("app").removeEventListener("scroll", reposition);
    }, {once: true});
    reposition();
}

function initDashboard() {
    const clock = document.getElementById("clock");
    const signal = document.getElementById("signal-screen");
    for (const button of document.querySelectorAll("[data-signal]")) {
        button.onclick = () => {
            const label = button.dataset.signal;
            signal.querySelector("span").innerHTML = schoolPicture(label);
            signal.querySelector("strong").textContent = label === "Ferien" ? "Schöne Ferien!" : label;
            signal.showModal();
        };
    }
    signal.querySelector("button").onclick = () => signal.close();
    const quiet = document.getElementById("quiet-screen");
    document.getElementById("quiet-button").onclick = () => quiet.showModal();
    quiet.querySelector("button").onclick = () => quiet.close();
    initDashboardTimers();
    const editor = document.getElementById("day-editor");
    const form = editor.querySelector("form");
    const fields = form.elements;
    const status = document.getElementById("day-status");
    const refreshPlan = initDashboardPlan(status);
    const picker = document.getElementById("current-class");
    const clearButton = document.getElementById("clear-dashboard-materials");
    const materialError = document.getElementById("material-error");
    clearButton.onclick = () => {
        if (storeMaterialSelection([], materialError)) refreshMaterials();
    };
    function refreshMaterials() {
        clearButton.disabled = true;
        const list = document.querySelector("#today-materials .selected-materials");
        try {
            const materials = loadSelectedMaterials();
            displayMaterials(list, materials, schoolClass(picker.value)?.grade !== 4);
            clearButton.disabled = !materials.length;
        } catch {
            list.textContent = "Materialien konnten nicht geladen werden.";
        }
    }
    initCurrentClass(status, () => {
        refreshPlan(new Date());
        refreshMaterials();
    });
    refreshMaterials();
    if (picker.disabled) {
        picker.options[0].textContent = "Noch keine Klasse angelegt";
        const link = document.getElementById("create-class-link");
        link.hidden = false;
        link.querySelector("button").onclick = () => {
            showPage("classes");
            document.querySelector("#new-class input").focus();
        };
    }
    let today;
    let entry;

    function display() {
        document.getElementById("weather").textContent = weatherOptions[entry.weather] || "🌡️ Wetter wählen";
        document.getElementById("calendar").textContent = "📅 " +
            new Date(entry.date + "T12:00:00").toLocaleDateString("de-DE", { dateStyle: "full" });
        document.getElementById("season").textContent = seasons[entry.season];
    }

    function tick() {
        const now = new Date();
        clock.textContent = now.toTimeString().slice(0, 5);
        refreshPlan(now);
        if (today === localDay(now)) return;
        today = localDay(now);
        updateUpcomingEvents(today);
        const holidayButton = document.querySelector('[data-signal="Ferien"]');
        holidayButton.hidden = true;
        const day = today;
        isLastDayBeforeBreak(day).then(visible => {
            if (holidayButton.isConnected && today === day) holidayButton.hidden = !visible;
        });
        editor.close();
        entry = { date: today, season: seasonFor(today), weather: "" };
        try {
            const saved = loadData("dashboard.day", null);
            if (saved && saved.today === today) entry = saved;
        } catch {
            status.textContent = "Gespeicherte Wetterkarte konnte nicht geladen werden.";
        }
        display();
    }

    function updateDays() {
        if (!fields.year.validity.valid) return;
        const count = daysInMonth(Number(fields.year.value), Number(fields.month.value));
        for (const radio of fields.day) {
            radio.disabled = Number(radio.value) > count;
            radio.parentElement.hidden = radio.disabled;
        }
        if (Number(fields.day.value) > count) fields.day.value = String(count);
    }

    fields.year.oninput = updateDays;
    for (const month of fields.month) month.onchange = updateDays;
    form.querySelectorAll(".year-picker button").forEach((button, index) => {
        button.onclick = () => {
            if (index === 0) fields.year.stepDown();
            else fields.year.stepUp();
            updateDays();
        };
    });

    document.querySelector(".weather-card").onclick = () => {
        form.reset();
        const [year, month, day] = entry.date.split("-").map(Number);
        fields.year.value = year;
        fields.month.value = String(month);
        updateDays();
        fields.day.value = String(day);
        fields.season.value = entry.season;
        fields.weather.value = entry.weather;
        form.querySelector('[role="alert"]').textContent = "";
        editor.showModal();
    };
    form.querySelector('footer button[type="button"]').onclick = () => editor.close();
    form.onsubmit = event => {
        event.preventDefault();
        const date = [String(Number(fields.year.value)).padStart(4, "0"),
            fields.month.value.padStart(2, "0"), fields.day.value.padStart(2, "0")].join("-");
        const next = { today, date, season: fields.season.value, weather: fields.weather.value };
        try {
            saveData("dashboard.day", next);
        } catch {
            form.querySelector('[role="alert"]').textContent = "Speichern fehlgeschlagen. Prüfe den Browserspeicher.";
            return;
        }
        entry = next;
        status.textContent = "";
        display();
        editor.close();
    };
    tick();
    dashboardClock = setInterval(tick, 1000);
}

function initDashboardPlan(status) {
    const panel = document.getElementById("today-plan");
    const dialog = document.getElementById("dashboard-options");
    const form = dialog.querySelector("form");
    const error = form.querySelector('[role="alert"]');
    let mode = "hidden";
    let lastMinute;
    try {
        mode = loadData("dashboard.schedule", "hidden");
    } catch {
        status.textContent = "Dashboard-Einstellungen konnten nicht geladen werden.";
    }

    function refresh(now) {
        panel.dataset.mode = mode;
        panel.hidden = mode === "hidden";
        if (panel.hidden) return;
        const day = localDay(now);
        const time = now.toTimeString().slice(0, 5);
        const picker = document.getElementById("current-class");
        const planId = picker.value;
        if (lastMinute === day + time + planId) return;
        lastMinute = day + time + planId;
        const list = panel.querySelector("ol");
        const subtitle = panel.querySelector("small");
        list.replaceChildren();
        if (!planId) {
            subtitle.textContent = picker.disabled
                ? "Bitte zuerst unter „Einstellungen → Klassenverwaltung → Klassenlisten“ eine Klasse anlegen."
                : "Bitte oben eine Klasse auswählen.";
            return;
        }
        try {
            const schedule = loadSchoolSchedule();
            subtitle.textContent = dayLabel(day) + (schedule.example ? " · Beispielzeiten" : "");
            const rows = dashboardRows(day, time, schedule, mode, planId);
            for (const row of rows) {
                const item = document.createElement("li");
                const range = document.createElement("span");
                range.textContent = row.slot.join("–");
                const label = document.createElement("span");
                label.textContent = row.label;
                item.append(range, label);
                if (row.pause) item.className = "dashboard-break";
                if (row.active) {
                    item.setAttribute("aria-current", "time");
                    const badge = document.createElement("strong");
                    badge.textContent = "Jetzt";
                    item.append(badge);
                }
                list.append(item);
            }
            if (!rows.length) subtitle.textContent += " · Zurzeit kein Unterricht";
        } catch {
            list.replaceChildren();
            subtitle.textContent = "Stundenplan konnte nicht geladen werden.";
        }
    }

    const gear = document.getElementById("dashboard-gear");
    gear.onclick = () => {
        form.elements.schedule.value = mode;
        error.textContent = "";
        openDashboardMenu(dialog, gear);
    };
    form.querySelector('button[type="button"]').onclick = () => dialog.close();
    form.onsubmit = event => {
        event.preventDefault();
        const value = form.elements.schedule.value;
        try {
            saveData("dashboard.schedule", value);
        } catch {
            error.textContent = "Einstellung konnte nicht gespeichert werden.";
            return;
        }
        mode = value;
        lastMinute = null;
        refresh(new Date());
        dialog.close();
    };
    return refresh;
}

function dashboardRows(day, time, { times, breaks }, mode, planId) {
    const current = activePeriod(times, time);
    const weekday = schoolDayIndex(day) < 5;
    const pause = weekday ? activePeriod(breaks, time) : -1;
    const rows = [];
    // In einer Lücke ohne eingetragene Pause nur die beiden Nachbarstunden zeigen.
    const next = times.findIndex(([start]) => time < start);
    const first = current >= 0 ? current - 1 : next - 1;
    const last = current >= 0 ? current + 1 : next;
    times.forEach((slot, i) => {
        if (mode === "compact" && (i < first || i > last)) return;
        const { current: lesson, once } = readLesson(day, i + 1, planId);
        const text = lessonLabel(lesson);
        rows.push({
            slot, active: i === current && !!text,
            label: (i+1) + ". " + (text || "Freistunde") + (once ? " · Einmalig" : "")
        });
        if (weekday && breaks[i] && (mode === "full" || i === pause || (current >= 0 && i < last))) {
            rows.push({ slot: breaks[i], label: "Pause", pause: true, active: i === pause });
        }
    });
    return rows;
}

function updateUpcomingEvents(today) {
    const panel = document.getElementById("upcoming-events");
    if (!panel) return;
    panel.replaceChildren();
    try {
        const keys = Object.keys(localStorage)
            .filter(key => /^calendar\.\d{4}-\d{2}-\d{2}$/.test(key) && key >= "calendar." + today)
            .sort();
        for (const key of keys) {
            const day = key.slice(9);
            for (const event of loadData(key, [])) {
                const row = document.createElement("p");
                const date = document.createElement("time");
                date.dateTime = day;
                date.textContent = new Date(day + "T12:00:00").toLocaleDateString("de-DE", {
                    weekday: "short", day: "2-digit", month: "2-digit", year: "2-digit"
                });
                row.append(date, event);
                panel.append(row);
            }
        }
        if (!panel.childElementCount) panel.textContent = "Keine anstehenden Termine";
    } catch {
        panel.textContent = "Termine konnten nicht geladen werden.";
    }
}

window.addEventListener("storage", event => {
    if (!event.key || event.key.startsWith("calendar.")) updateUpcomingEvents(localDay(new Date()));
});
