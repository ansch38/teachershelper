let timetableClock;
const schoolDays = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const sampleTimes = ["08:00","08:50","09:55","10:45","11:45","12:35","13:50","14:40","15:35","16:25"]
    .map((start, i) => [start, ["08:45","09:35","10:40","11:30","12:30","13:20","14:35","15:25","16:20","17:10"][i]]);

function schoolDayIndex(day) {
    return (new Date(day + "T12:00:00").getDay() + 6) % 7;
}

function readLesson(day, period, planId) {
    const weeklySlot = "timetable." + schoolDays[schoolDayIndex(day)] + "." + period;
    const onceSlot = "exception." + day + "." + period;
    const prefix = "classPlan." + planId + ".";
    const weeklyKey = prefix + weeklySlot;
    const onceKey = prefix + onceSlot;

    // Alte, nicht zugeordnete Stunden bleiben als gemeinsame Vorlage lesbar.
    // Neue Änderungen betreffen nur den Plan der ausgewählten Klasse.
    const original = loadData(weeklySlot, "");
    const legacy = typeof original === "string" ? {text: original, icon: ""} : original;
    const matches = !legacy.classId || legacy.classId === planId;
    const weekly = loadData(weeklyKey, matches ? legacy : {text: "", icon: ""});
    const oldOnce = loadData(onceSlot, null);
    const owner = oldOnce?.classId || legacy.classId;
    const fallback = !owner || owner === planId ? oldOnce : null;
    // false unterdrückt eine zurückgenommene ältere Ausnahme nur für diesen Plan.
    const once = loadData(onceKey, fallback) || null;
    return { weeklyKey, onceKey, weekly, once, current: once || weekly };
}

function lessonLabel(lesson) {
    return [lesson.icon, lesson.text, schoolClass(lesson.classId)?.name].filter(Boolean).join(" ").trim();
}

function activePeriod(times, time) {
    return times.findIndex(slot => slot && slot[0] <= time && time < slot[1]);
}

function resolveBreaks(times, settings) {
    return times.slice(1).map(([start], i) => {
        const end = times[i][1];
        const setting = settings[i];
        if (setting === "none") return null;
        if (Array.isArray(setting)) return setting;
        return end < start ? [end, start] : null;
    });
}

function loadSchoolSchedule() {
    const saved = loadData("timetable.times", null);
    // Ältere Pläne enthalten nur die Unterrichtszeiten als Array.
    const times = Array.isArray(saved) ? saved : saved?.times || sampleTimes;
    const settings = saved?.settings || [];
    return { times, settings, breaks: resolveBreaks(times, settings), example: !saved };
}

function renderTimetable() {
    const icons = {
        "📖":"Lesen", "✏️":"Schreiben", "🔢":"Mathe", "🇬🇧":"Englisch", "🌍":"Erdkunde",
        "🔬":"Forschen", "🎨":"Kunst", "🎵":"Musik", "⚽":"Sport", "💻":"Computer",
        "🧩":"Spielen", "🛠️":"Werken", "🌱":"Natur", "🏊":"Schwimmen", "🍽️":"Essen",
        "⭐":"Besonderes", "🧮":"Rechnen", "🦊":"Sachkunde", "🧸":"Klassenrat",
        "🎭":"Theater", "🚌":"Ausflug", "🧘":"Ruhezeit", "🐝":"Freiarbeit"
    };
    return `<section class="planner timetable">
        <div class="plan-heading">
            ${currentClassPicker("Stundenplan für")}
            <button id="gear" aria-label="Einstellungen" title="Einstellungen" aria-haspopup="dialog">⚙︎</button>
        </div>
        <p id="plan-error" role="alert"></p>
        <div id="plan-hint" class="card" hidden>
            <p></p><button id="manage-classes">Zu den Klassenlisten</button>
        </div>
        <div class="card" id="plan-content" hidden>
            <div class="tools">
                <button id="week">Woche</button><button id="day">Tag</button>
                <button id="previous" aria-label="Zurück">‹</button>
                <input type="date" aria-label="Angezeigtes Datum" min="1000-01-01" max="9998-12-31">
                <button id="next" aria-label="Weiter">›</button>
                <button id="today">Heute</button>
            </div>
            <h3></h3>
            <p role="status"></p><p role="alert"></p>
            <small id="holiday-message"></small>
            <div class="timetable-scroll"><table></table></div>
            </div>
            ${timetableOptions()}
            <dialog id="lesson"><form>
                <h3></h3>
                <label>Gültigkeit<select name="scope">
                    <option value="weekly">Jede Woche</option>
                    <option value="once">Nur an diesem Datum</option>
                </select></label>
                <label>Klasse<select name="classId"><option value="">Ohne Zuordnung</option></select></label>
                <label>Fach und Raum<textarea name="lessonText" rows="3"></textarea></label>
                <fieldset class="subjects"><legend>Symbol</legend>
                    ${Object.entries({"":"Ohne Symbol", ...icons}).map(([icon, name]) =>
                        `<label><input type="radio" name="icon" value="${icon}">
                            <span>${icon || "–"}</span>${name}</label>`).join("")}
                </fieldset>
                <button type="button" id="restore">Einmalige Änderung zurücknehmen</button>
                <p role="alert"></p>
                <div class="tools"><button type="button" class="cancel">Abbrechen</button><button class="accent">Speichern</button></div>
            </form></dialog>
            <dialog id="times"><form>
                <h3>Unterricht und Pausen</h3>
                <p>Automatisch nutzt die gesamte Zeit zwischen zwei Stunden.</p>
                ${sampleTimes.map((_, i) => `
                    <div class="tools lesson-time">${i+1}. Stunde
                        <input type="time" required aria-label="Beginn Stunde ${i+1}">
                        <input type="time" required aria-label="Ende Stunde ${i+1}">
                    </div>
                    ${i === sampleTimes.length - 1 ? "" : `
                        <div class="tools break-time">
                            <label>Pause nach Stunde ${i+1}
                                <select>
                                    <option value="auto">Automatisch</option>
                                    <option value="custom">Eigene Zeiten</option>
                                    <option value="none">Keine Pause</option>
                                </select>
                            </label>
                            <input type="time" required aria-label="Beginn Pause ${i+1}">
                            <input type="time" required aria-label="Ende Pause ${i+1}">
                        </div>`}`).join("")}
                <p role="alert"></p>
                <div class="tools"><button type="button" class="cancel">Abbrechen</button><button class="accent">Speichern</button></div>
            </form></dialog>
        </section>`;
}

function initTimetable() {
    const root = document.querySelector(".timetable");
    const find = selector => root.querySelector(selector);
    const picker = find("#current-class");
    const error = find("#plan-error");
    const hint = find("#plan-hint");
    find("#manage-classes").onclick = () => showPage("classes");
    initCurrentClass(error, () => {
        if (!planId || !picker.value) {
            showPage("timetable");
            return;
        }
        planId = picker.value;
        draw();
    });
    let planId = picker.value;
    find("#gear").hidden = !planId;
    if (!planId) {
        hint.hidden = !!error.textContent;
        hint.querySelector("p").textContent = picker.disabled
            ? "Bitte lege zuerst eine Klasse in den Klassenlisten an."
            : "Bitte wähle oben eine Klasse aus, um ihren Stundenplan zu öffnen.";
        return;
    }
    find("#plan-content").hidden = false;
    const date = find('input[type=date]');
    const table = find("table");
    const lesson = find("#lesson");
    const hours = find("#times");
    const status = find('[role="status"]');
    let selected = localDay(new Date());
    const preferences = find("#preferences");
    const optionsForm = preferences.querySelector("form");
    const showHolidays = holidayDisplay(root);
    let options = {};
    let daily = false;
    let times;
    let example;
    let settings, breaks;
    try {
        options = loadData("timetable.preferences", {});
        daily = options.view === "day";
        ({ times, settings, breaks, example } = loadSchoolSchedule());
    } catch {
        find('[role="alert"]').textContent = "Unterrichtszeiten konnten nicht geladen werden.";
        return;
    }

    function tick() {
        const now = new Date();
        const today = localDay(now);
        const time = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
        const index = activePeriod(times, time);
        let message = "Kein Unterricht";
        const old = table.querySelector(".running");
        if (old) old.classList.remove("running");
        if (index >= 0) {
            const period = index + 1;
            try {
                const label = lessonLabel(readLesson(today, period, planId).current);
                if (label) {
                    message = period + ". Stunde · " + label;
                    const cell = table.querySelector(`[data-slot="${today}-${period}"]`);
                    if (cell) cell.classList.add("running");
                } else message = "Freistunde";
            } catch {
                message = "Stunde nicht lesbar";
            }
        } else {
            const pause = activePeriod(breaks, time);
            if (pause >= 0 && schoolDayIndex(today) < 5) {
                message = "Pause · " + breaks[pause].join("–");
                const cell = table.querySelector(`[data-break="${today}-${pause}"]`);
                if (cell) cell.classList.add("running");
            }
        }
        status.textContent = "Jetzt · " + message + (example ? " (Beispielzeiten)" : "");
    }

    function commit(dialog, key, value) {
        try {
            if (value === null) localStorage.removeItem(key);
            else saveData(key, value);
        } catch {
            dialog.querySelector('[role="alert"]').textContent = "Speichern fehlgeschlagen. Prüfe den Browserspeicher.";
            return false;
        }
        dialog.close();
        showStorageNotice();
        return true;
    }

    function edit(day, period, data) {
        const form = lesson.querySelector("form");
        const { scope, lessonText, icon, classId } = form.elements;
        classId.length = 1;
        for (const group of loadData("school.classes", [])) {
            classId.add(new Option(group.name, group.id));
        }
        const readDraft = () => ({
            text: lessonText.value, icon: icon.value,
            classId: lessonText.value.trim() || icon.value ? classId.value : ""
        });
        lesson.querySelector("h3").textContent = dayLabel(day) + " · " + period + ". Stunde";
        lesson.querySelector('[role="alert"]').textContent = "";
        const weekly = {...data.weekly};
        if (!lessonLabel(weekly)) weekly.classId = planId;
        const drafts = { weekly, once: {...(data.once || weekly)} };
        let mode = data.once ? "once" : "weekly";
        scope.value = mode;
        function fill() {
            lessonText.value = drafts[mode].text;
            icon.value = drafts[mode].icon;
            classId.value = drafts[mode].classId || "";
        }
        fill();
        scope.onchange = () => {
            const changed = lessonText.value !== drafts[mode].text || icon.value !== drafts[mode].icon ||
                classId.value !== (drafts[mode].classId || "");
            drafts[mode] = readDraft();
            mode = scope.value;
            if (changed && mode === "once" && !data.once) drafts.once = {...drafts.weekly};
            fill();
        };
        find("#restore").hidden = !data.once;
        find("#restore").onclick = () => {
            if (commit(lesson, data.onceKey, false)) draw();
        };
        form.onsubmit = event => {
            event.preventDefault();
            const key = mode === "weekly" ? data.weeklyKey : data.onceKey;
            if (commit(lesson, key, readDraft())) draw();
        };
        lesson.showModal();
    }

    function draw() {
        date.value = selected;
        find("#day").setAttribute("aria-pressed", daily);
        find("#week").setAttribute("aria-pressed", !daily);
        const monday = shiftDay(selected, -schoolDayIndex(selected));
        const days = daily ? [selected] : Array.from({length: 5}, (_, i) => shiftDay(monday, i));
        find("h3").textContent = daily ? dayLabel(selected) : dayLabel(monday) + " – " + dayLabel(days[4]);
        table.innerHTML = `<thead><tr><th>Stunde</th>${days.map(day =>
            `<th>${schoolDays[schoolDayIndex(day)]}<br>${day.slice(8)}.${day.slice(5,7)}.</th>`).join("")}</tr></thead><tbody></tbody>`;
        times.forEach(([start, end], i) => {
            const row = table.tBodies[0].insertRow();
            const heading = document.createElement("th");
            heading.textContent = (i+1) + ". · " + start + "–" + end;
            row.append(heading);
            for (const day of days) {
                const button = document.createElement("button");
                row.insertCell().append(button);
                button.dataset.slot = day + "-" + (i+1);
                button.title = dayLabel(day) + ", " + (i+1) + ". Stunde bearbeiten";
                try {
                    const data = readLesson(day, i+1, planId);
                    const group = schoolClass(data.current.classId);
                    button.textContent = data.current.text || (data.current.icon || group ? "" : data.once ? "Frei" : "+");
                    if (group) button.textContent += "\n" + group.name;
                    if (data.once) {
                        button.className = "exception";
                        button.textContent = "Einmalig\n" + button.textContent;
                    }
                    if (data.current.icon) {
                        const symbol = document.createElement("span");
                        symbol.className = "subject-icon";
                        symbol.textContent = data.current.icon;
                        button.prepend(symbol);
                    }
                    button.onclick = () => edit(day, i+1, data);
                } catch {
                    button.disabled = true;
                    button.textContent = "Lesefehler";
                }
            }
            if (breaks[i] && days.some(day => schoolDayIndex(day) < 5)) {
                const pause = table.tBodies[0].insertRow();
                pause.className = "pause";
                const label = document.createElement("th");
                label.textContent = breaks[i].join("–");
                pause.append(label);
                for (const day of days) {
                    const cell = pause.insertCell();
                    cell.dataset.break = day + "-" + i;
                    cell.textContent = "Pause";
                }
            }
        });
        tick();
        showHolidays(days, options);
    }

    const {view, region, holidays} = optionsForm.elements;
    find("#gear").onclick = () => {
        view.value = options.view || "week";
        region.value = options.region || "";
        holidays.checked = !!options.holidays;
        region.required = holidays.checked;
        preferences.querySelector('[role="alert"]').textContent = "";
        preferences.showModal();
    };
    holidays.onchange = () => region.required = holidays.checked;
    optionsForm.onsubmit = event => {
        event.preventDefault();
        const next = {view: view.value, region: region.value, holidays: holidays.checked};
        if (commit(preferences, "timetable.preferences", next)) {
            if (next.view !== (options.view || "week")) daily = next.view === "day";
            options = next;
            draw();
        }
    };

    const lessons = hours.querySelectorAll(".lesson-time input");
    const pauseRows = hours.querySelectorAll(".break-time");
    function refreshBreaks() {
        pauseRows.forEach((row, i) => {
            const mode = row.querySelector("select").value;
            const [start, end] = row.querySelectorAll("input");
            if (mode === "auto") {
                start.value = lessons[i*2+1].value;
                end.value = lessons[i*2+2].value;
            }
            start.disabled = end.disabled = mode !== "custom";
            start.hidden = end.hidden = mode === "none";
        });
    }
    hours.onchange = refreshBreaks;
    find("#hours").onclick = () => {
        preferences.close();
        hours.querySelector('[role="alert"]').textContent = "";
        lessons.forEach((input, i) => input.value = times[Math.floor(i/2)][i%2]);
        pauseRows.forEach((row, i) => {
            const custom = Array.isArray(settings[i]);
            row.querySelector("select").value = custom ? "custom" : settings[i] || "auto";
            row.querySelectorAll("input").forEach((input, j) => input.value = custom ? settings[i][j] : "");
        });
        refreshBreaks();
        hours.showModal();
        hours.scrollTop = 0;
    };
    hours.querySelector("form").onsubmit = event => {
        event.preventDefault();
        const next = times.map((_, i) => [lessons[i*2].value, lessons[i*2+1].value]);
        if (next.some(([start,end], i) => start >= end || (i && start < next[i-1][1]))) {
            hours.querySelector('[role="alert"]').textContent = "Bitte ordne die Stunden zeitlich ohne Überschneidungen.";
            return;
        }
        const choices = Array.from(pauseRows, row => {
            const mode = row.querySelector("select").value;
            return mode === "custom" ? Array.from(row.querySelectorAll("input"), input => input.value) : mode;
        });
        const pauses = resolveBreaks(next, choices);
        const invalid = pauses.findIndex((slot, i) => slot &&
            (slot[0] >= slot[1] || slot[0] < next[i][1] || slot[1] > next[i+1][0]));
        if (invalid >= 0) {
            hours.querySelector('[role="alert"]').textContent =
                `Pause nach Stunde ${invalid+1} muss innerhalb von ${next[invalid][1]}–${next[invalid+1][0]} liegen und ein späteres Ende haben.`;
            return;
        }
        if (commit(hours, "timetable.times", { times: next, settings: choices })) {
            settings = choices;
            breaks = pauses;
            times = next;
            example = false;
            draw();
        }
    };
    root.querySelectorAll(".cancel").forEach(button => button.onclick = () => button.closest("dialog").close());
    find("#week").onclick = () => { daily = false; draw(); };
    find("#day").onclick = () => { daily = true; draw(); };
    find("#previous").onclick = () => { selected = shiftDay(selected, daily ? -1 : -7); draw(); };
    find("#next").onclick = () => { selected = shiftDay(selected, daily ? 1 : 7); draw(); };
    find("#today").onclick = () => { selected = localDay(new Date()); draw(); };
    date.onchange = () => {
        if (date.value && date.validity.valid) selected = date.value;
        draw();
    };
    draw();
    timetableClock = setInterval(tick, 1000);
}
