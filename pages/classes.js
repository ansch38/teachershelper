function gradePicker(id) {
    return `<select id="${id}" aria-label="Klassenstufe">
        <option value="">Stufe offen</option>
        ${[1, 2, 3, 4].map(n => `<option value="${n}">Stufe ${n}</option>`).join("")}
    </select>`;
}

function schoolClass(id) {
    return id ? loadData("school.classes", []).find(group => group.id === id) : null;
}

function classLabel(group) {
    return group.name + (group.grade ? " · Stufe " + group.grade : " · Stufe offen");
}

function managementMenu(page) {
    return `<header class="planner management">
        <button data-section="settings">← Einstellungen</button>
        <h2>Klassenverwaltung</h2>
        <div class="tools" role="group" aria-label="Klassenverwaltung">
            <button data-section="classes" aria-pressed="${page === "classes"}">Klassenlisten</button>
            <button data-section="timetable" aria-pressed="${page === "timetable"}">Stundenplan</button>
        </div>
    </header>`;
}

function currentClassPicker(label) {
    return `<label>${label}
        <select id="current-class"><option value="">Klasse auswählen</option></select>
    </label>`;
}

function initCurrentClass(status, onChange = () => {}) {
    const picker = document.getElementById("current-class");
    try {
        const classes = loadData("school.classes", []);
        picker.length = 1;
        for (const group of classes) picker.add(new Option(classLabel(group), group.id));
        let active = loadData("school.current", "");
        if (classes.some(group => group.id === active)) picker.value = active;
        picker.disabled = !classes.length;
        picker.onchange = () => {
            try {
                saveData("school.current", picker.value);
                active = picker.value;
            } catch {
                picker.value = active;
                status.textContent = "Klassenauswahl konnte nicht gespeichert werden.";
                return;
            }
            status.textContent = "";
            onChange();
        };
    } catch {
        status.textContent = "Klassen konnten nicht geladen werden.";
    }
}

function classPicker() {
    return `<select id="class-picker" aria-label="Klasse"></select>`;
}

function renderClasses() {
    return `<section class="card planner roster class-create" aria-labelledby="create-heading">
            <h3 id="create-heading">Neue Klasse erstellen</h3>
            <form class="tools" id="new-class">
                <input required placeholder="Klassenname, z. B. 2a" aria-label="Neue Klasse">
                ${gradePicker("new-grade")}
                <button class="accent">Klasse anlegen</button>
            </form>
            <p id="create-error" role="alert"></p>
        </section>
        <section class="card planner roster class-edit" aria-labelledby="edit-heading">
            <h3 id="edit-heading">Bestehende Klasse verwalten</h3>
            <div class="plan-heading">${currentClassPicker("Klasse")}</div>
            <div class="tools">
                <label>Klassenstufe ${gradePicker("edit-grade")}</label>
            </div>
            <form id="add-names">
                <label>Namen hinzufügen (ein Kind pro Zeile)
                    <textarea rows="4" required></textarea>
                </label>
                <button class="accent">Hinzufügen</button>
            </form>
            <p role="status"></p><div id="children"></div>
            <small>Klassen und Anwesenheit werden lokal in diesem Browser gespeichert.</small>
        </section>`;
}

function renderAttendance() {
    return `<h2>Anwesenheit</h2>
        <section class="card planner roster">
            <div class="tools">${classPicker()}
                <input id="roll-date" type="date" aria-label="Datum" required>
                <button id="roll-today">Heute</button>
            </div>
            <div class="tools" role="group" aria-label="Erfassungsmodus">
                <button data-mark="present" aria-pressed="true">Anwesende erfassen</button>
                <button data-mark="absent" aria-pressed="false">Abwesende erfassen</button>
            </div>
            <div class="tools">
                <button id="roll-rest" class="accent" disabled>Rest abwesend</button>
                <span id="roll-count"></span>
            </div>
            <p role="status"></p><div id="children"></div>
        </section>`;
}

function initRoster(page) {
    const picker = document.getElementById(page === "classes" ? "current-class" : "class-picker");
    const status = document.querySelector(".roster [role=status]");
    const date = document.getElementById("roll-date");
    const list = document.getElementById("children");
    let classes;
    try {
        classes = loadData("school.classes", []);
    } catch {
        status.textContent = "Klassen konnten nicht geladen werden.";
        return;
    }
    const selected = () => classes.find(item => item.id === picker.value);
    const attendanceKey = day => "attendance." + picker.value + "." + day;
    const id = () => crypto.randomUUID();

    function store(key, value) {
        try {
            saveData(key, value);
            status.textContent = "Gespeichert";
            return true;
        } catch {
            status.textContent = "Speichern fehlgeschlagen. Prüfe den Browserspeicher.";
            return false;
        }
    }

    function update(next, active) {
        if (!store("school.classes", next)) return false;
        showStorageNotice();
        classes = next;
        populate(active);
        return true;
    }

    function changeChildren(children) {
        const group = selected();
        return update(classes.map(item => item === group ? {...group, children} : item), group.id);
    }

    function editRow(child, group) {
        const row = document.createElement("form");
        row.className = "tools";
        row.innerHTML = `<input required aria-label="Name"><button>Speichern</button>
            <button type="button">Entfernen</button>`;
        const [input, , remove] = row.elements;
        input.value = child.name;
        row.onsubmit = event => {
            event.preventDefault();
            const name = input.value.trim();
            if (name) changeChildren(group.children.map(c => c === child ? {...c, name} : c));
        };
        remove.onclick = () => {
            if (confirm(child.name + " aus der Klasse entfernen?")) {
                changeChildren(group.children.filter(c => c !== child));
            }
        };
        return row;
    }

    const rest = document.getElementById("roll-rest");
    const count = document.getElementById("roll-count");
    let mode = "present";

    function drawAttendance(group, marks) {
        const key = attendanceKey(date.value);
        const labels = { present: "Anwesend", absent: "Abwesend" };
        const rows = group.children.map(child => {
            const row = document.createElement("label");
            row.className = "tools roll-row";
            row.innerHTML = '<input type="checkbox"><span></span><strong></strong>';
            const [box, name, badge] = row.children;
            name.textContent = child.name;
            box.onchange = () => {
                const next = {...marks, [child.id]: box.checked ? mode : ""};
                if (store(key, next)) marks = next;
                refresh();
            };
            list.append(row);
            return { child, box, badge };
        });

        function refresh() {
            let open = 0;
            for (const {child, box, badge} of rows) {
                const value = marks[child.id];
                box.checked = value === mode;
                box.setAttribute("aria-label", child.name + " – " + labels[mode]);
                badge.dataset.status = value || "open";
                badge.textContent = labels[value] || "Noch nicht erfasst";
                if (!value) open++;
            }
            rest.disabled = open === 0;
            count.textContent = open + " von " + rows.length + " offen";
        }

        rest.onclick = () => {
            const next = {...marks};
            for (const child of group.children) {
                if (!next[child.id]) next[child.id] = mode === "present" ? "absent" : "present";
            }
            if (store(key, next)) {
                marks = next;
                refresh();
            }
        };
        refresh();
    }

    function draw() {
        const group = selected();
        status.textContent = "";
        if (page === "classes") {
            document.getElementById("add-names").hidden = !group;
            const grade = document.getElementById("edit-grade");
            grade.disabled = !group;
            grade.value = group?.grade || "";
        }
        if (list) list.replaceChildren();
        if (date) {
            rest.disabled = true;
            rest.onclick = null;
            count.textContent = "";
        }
        if (!group) {
            status.textContent = classes.length ? "Bitte oben eine Klasse auswählen." : "Bitte zuerst eine Klasse anlegen.";
            return;
        }
        if (!list) return;
        if (date && !date.value) {
            status.textContent = "Bitte ein Datum auswählen.";
            return;
        }
        let marks;
        try {
            if (date) marks = loadData(attendanceKey(date.value), {});
        } catch {
            status.textContent = "Anwesenheit konnte nicht geladen werden.";
            return;
        }
        if (!group.children.length) status.textContent = "Diese Klasse enthält noch keine Namen.";
        if (date) drawAttendance(group, marks);
        else for (const child of group.children) list.append(editRow(child, group));
    }

    function populate(active) {
        if (page === "classes") {
            initCurrentClass(status, draw);
            if (active && active !== picker.value) {
                picker.value = active;
                picker.onchange();
            } else {
                draw();
            }
            return;
        }
        picker.replaceChildren(...classes.map(group => new Option(group.name, group.id)));
        picker.disabled = !classes.length;
        draw();
    }

    picker.onchange = draw;
    if (date) {
        date.value = localDay(new Date());
        let today = date.value;
        attendanceClock = setInterval(() => {
            const next = localDay(new Date());
            if (next === today) return;
            const followToday = date.value === today;
            today = next;
            if (followToday) {
                date.value = today;
                draw();
            }
        }, 1000);
        date.oninput = draw;
        const modes = document.querySelectorAll("[data-mark]");
        for (const button of modes) {
            button.onclick = () => {
                mode = button.dataset.mark;
                modes.forEach(item => item.setAttribute("aria-pressed", item === button));
                rest.textContent = mode === "present" ? "Rest abwesend" : "Rest anwesend";
                draw();
            };
        }
        document.getElementById("roll-today").onclick = () => {
            date.value = localDay(new Date());
            draw();
        };
    }
    if (page === "classes") {
        document.getElementById("edit-grade").onchange = event => {
            const group = selected();
            const grade = Number(event.target.value) || null;
            const next = classes.map(item => item === group ? {...item, grade} : item);
            if (store("school.classes", next)) {
                showStorageNotice();
                classes = next;
                picker.selectedOptions[0].textContent = classLabel(selected());
            }
            else event.target.value = group.grade || "";
        };
        document.getElementById("new-class").onsubmit = event => {
            event.preventDefault();
            const error = document.getElementById("create-error");
            error.textContent = "";
            const input = event.target.elements[0];
            const name = input.value.trim();
            if (!name || classes.some(c => c.name === name)) {
                error.textContent = "Bitte einen neuen Klassennamen eingeben.";
                return;
            }
            const grade = Number(document.getElementById("new-grade").value) || null;
            const group = {id: id(), name, grade, children: []};
            if (update([...classes, group], group.id)) event.target.reset();
        };
        document.getElementById("add-names").onsubmit = event => {
            event.preventDefault();
            const input = event.target.elements[0];
            const children = input.value.split("\n").map(s => s.trim()).filter(Boolean)
                .map(name => ({id: id(), name}));
            if (children.length && changeChildren([...selected().children, ...children])) input.value = "";
        };
    }
    if (page === "wheel") {
        document.getElementById("use-present").onclick = () => {
            if (!selected() || wheelSpinning) return;
            try {
                const marks = loadData(attendanceKey(localDay(new Date())), {});
                const names = selected().children.filter(c => marks[c.id] === "present").map(c => c.name);
                if (!names.length) {
                    status.textContent = "Heute ist niemand als anwesend markiert. Das Rad bleibt unverändert.";
                    return;
                }
                document.getElementById("wheelInput").value = names.join("\n");
                createWheel();
                status.textContent = names.length + " übernommen";
            } catch {
                status.textContent = "Anwesenheit konnte nicht übernommen werden.";
            }
        };
    }
    populate();
}
