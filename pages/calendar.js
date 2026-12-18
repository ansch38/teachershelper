function renderCounter() {
    return `<h2>Durchzählen</h2>
        <section class="card counter">
            <output>0</output>
            <div><button aria-label="Eins weniger">−</button>
            <button aria-label="Eins mehr">+</button></div>
        </section>`;
}

function initCounter() {
    const number = document.querySelector(".counter output");
    document.querySelectorAll(".counter button").forEach((button, index) => {
        button.onclick = () => number.value = String(Number(number.value) + (index ? 1 : -1));
    });
}

function shiftDay(day, amount) {
    const date = new Date(day + "T12:00:00");
    date.setDate(date.getDate() + amount);
    return localDay(date);
}

function dayLabel(day) {
    return new Date(day + "T12:00:00").toLocaleDateString("de-DE", { dateStyle: "full" });
}

function renderCalendar() {
    return `<h2>Kalender</h2>
        <section class="card planner calendar">
            <div class="tools">
                <button aria-label="Vorheriger Monat">‹</button><h3></h3>
                <button aria-label="Nächster Monat">›</button><button>Heute</button>
            </div>
            <div class="month-grid"></div>
            <h3 id="selected-date"></h3>
            <div id="events"></div>
            <form class="tools">
                <input required placeholder="Neuer Eintrag" aria-label="Kalendereintrag">
                <button class="accent">Hinzufügen</button>
                <button type="button" hidden>Abbrechen</button>
            </form>
            <p role="alert"></p>
        </section>`;
}

function initCalendar() {
    const root = document.querySelector(".calendar");
    const grid = root.querySelector(".month-grid");
    const list = root.querySelector("#events");
    const form = root.querySelector("form");
    const [input, submit, cancel] = form.elements;
    const alert = root.querySelector('[role="alert"]');
    let selected = localDay(new Date());
    let editing;
    let entries;

    function reset() {
        editing = -1;
        input.value = "";
        submit.textContent = "Hinzufügen";
        cancel.hidden = true;
    }

    function save(next) {
        try {
            saveData("calendar." + selected, next);
        } catch {
            alert.textContent = "Speichern fehlgeschlagen. Prüfe den Browserspeicher.";
            return;
        }
        draw(selected);
    }

    function draw(day) {
        selected = day;
        reset();
        alert.textContent = "";
        const first = day.slice(0, 8) + "01";
        const date = new Date(first + "T12:00:00");
        root.querySelector("h3").textContent = date.toLocaleDateString("de-DE", { month: "long", year: "numeric" });
        grid.innerHTML = ["Mo","Di","Mi","Do","Fr","Sa","So"].map(d => `<strong>${d}</strong>`).join("");
        list.replaceChildren();
        root.querySelector("#selected-date").textContent = dayLabel(day);
        const today = localDay(new Date());
        for (let i = 0; i < daysInMonth(date.getFullYear(), date.getMonth() + 1); i++) {
            const key = shiftDay(first, i);
            const button = document.createElement("button");
            if (!i) button.style.gridColumnStart = (date.getDay() + 6) % 7 + 1;
            button.textContent = i + 1;
            if (key === today) button.className = "today";
            button.setAttribute("aria-pressed", key === selected);
            button.onclick = () => draw(key);
            grid.append(button);
            try {
                const items = loadData("calendar." + key, []);
                if (!Array.isArray(items)) throw Error();
                if (items.length) button.textContent += " •";
                if (key === selected) entries = items;
            } catch {
                button.disabled = true;
                alert.textContent = "Markierte Tage konnten nicht geladen werden.";
                if (key === selected) entries = null;
            }
        }
        form.hidden = !entries;
        if (!entries) return;
        if (!entries.length) list.textContent = "Keine Einträge";
        entries.forEach((value, i) => {
            const row = document.createElement("div");
            row.className = "tools";
            row.innerHTML = "<span></span><button>Bearbeiten</button><button>Löschen</button>";
            row.firstChild.textContent = value;
            const [edit, remove] = row.querySelectorAll("button");
            edit.onclick = () => {
                editing = i;
                input.value = value;
                submit.textContent = "Speichern";
                cancel.hidden = false;
                input.focus();
            };
            remove.onclick = () => {
                if (confirm("Eintrag löschen?")) save(entries.filter((_, n) => n !== i));
            };
            list.append(row);
        });
    }

    const [prev, next, today] = root.querySelectorAll(".tools button");
    prev.onclick = () => draw(shiftDay(selected.slice(0, 8) + "01", -1).slice(0, 8) + "01");
    next.onclick = () => draw(shiftDay(selected.slice(0, 8) + "01", 31).slice(0, 8) + "01");
    today.onclick = () => draw(localDay(new Date()));
    cancel.onclick = reset;
    form.onsubmit = event => {
        event.preventDefault();
        if (!input.value.trim()) return;
        const copy = entries.slice();
        copy[editing < 0 ? copy.length : editing] = input.value.trim();
        save(copy);
    };
    draw(selected);
}
