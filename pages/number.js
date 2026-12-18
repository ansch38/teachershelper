let numberClock;
const numberLimits = [20, 100, 1000, 1000000];

function renderNumber() {
    return `<h2>Zahl des Tages</h2>
        <section class="card planner daily-number">
            <div class="tools" role="group" aria-label="Klassenstufe">
                ${numberLimits.map((_, i) => `<button>Klasse ${i+1}</button>`).join("")}
            </div>
            <p></p><output></output><small></small>
            <div class="number-practice">
                <section><h3>Drei Fakten</h3><ul></ul></section>
                <section><h3>Fünf Rechenaufgaben</h3><ol></ol></section>
            </div>
            <p role="alert"></p>
        </section>`;
}

function initNumber() {
    const panel = document.querySelector(".daily-number");
    const buttons = panel.querySelectorAll("button");
    const error = panel.querySelector('[role="alert"]');
    let grade = 0;
    let group;
    let day;
    const cache = new Map();

    function draw(index) {
        grade = index;
        day = localDay(new Date());
        const limit = numberLimits[index];
        const key = "number.grade." + (index + 1);
        let saved = cache.get(key);
        try {
            saved = loadData(key, saved);
        } catch {
            error.textContent = "Browserspeicher nicht verfügbar.";
        }
        if (!saved || saved.day !== day) {
            // Ziehe aus dem verkleinerten Bereich und überspringe die letzte Zahl.
            const last = saved?.value;
            const exclude = Number.isInteger(last) && last >= 1 && last <= limit;
            let value = 1 + Math.floor(Math.random() * (exclude ? limit - 1 : limit));
            if (exclude && value >= last) value++;
            saved = { day, value };
        }
        cache.set(key, saved);
        try {
            saveData(key, saved);
            if (!group?.grade) saveData("number.selected", grade);
        } catch {
            error.textContent = "Die Zahl konnte nicht dauerhaft gespeichert werden.";
        }
        buttons.forEach((button, i) => button.setAttribute("aria-pressed", i === grade));
        panel.querySelector("p").textContent = group ? classLabel(group) + " · " + dayLabel(day) : dayLabel(day);
        const {facts, tasks} = numberPractice(saved.value, grade);
        for (const [selector, items] of [["ul", facts], ["ol", tasks]]) {
            panel.querySelector(selector).replaceChildren(...items.map(text => {
                const li = document.createElement("li");
                li.textContent = text;
                return li;
            }));
        }
        panel.querySelector("output").value = saved.value.toLocaleString("de-DE");
        panel.querySelector("small").textContent = "Zahlenraum 1 bis " + limit.toLocaleString("de-DE");
    }

    try {
        group = schoolClass(loadData("school.current", ""));
        const last = group?.grade ? group.grade - 1 : loadData("number.selected", 0);
        panel.querySelector(".tools").hidden = !!group?.grade;
        if (Number.isInteger(last) && numberLimits[last]) grade = last;
    } catch {
        error.textContent = "Klassenstufe konnte nicht geladen werden.";
    }
    buttons.forEach((button, i) => button.onclick = () => draw(i));
    draw(grade);
    numberClock = setInterval(() => {
        if (day !== localDay(new Date())) draw(grade);
    }, 1000);
}

// grade ist wie der Index in numberLimits nullbasiert.
function numberPractice(value, grade) {
    const format = n => n.toLocaleString("de-DE");
    const number = format(value);
    const digits = String(value).split("").map(Number);
    const limit = numberLimits[grade];
    const facts = [
        number + " ist " + (value % 2 ? "ungerade." : "gerade."),
        grade < 2
            ? "Die Zahl hat " + Math.floor(value / 10) + " Zehner und " + value % 10 + " Einer."
            : "Die Quersumme ist " + digits.reduce((sum, digit) => sum + digit, 0) + ".",
        grade === 0
            ? "Die Zahl davor ist " + format(value - 1) + "."
            : value % 2 === 0
                ? "Die Hälfte ist " + format(value / 2) + "."
                : "Bis " + format(limit) + " fehlen " + format(limit - value) + "."
    ];

    // Wähle die Richtung mit genug Platz für alle fünf Abstände.
    const up = value <= limit / 2;
    const steps = [[1, 2, 3, 4, 5], [5, 10, 7, 12, 20],
        [25, 100, 48, 150, 200], [1250, 10000, 375, 25000, 100000]][grade];
    const [a, b, c, d, e] = steps;
    const result = step => format(value + (up ? step : -step));
    const op = up ? "+" : "−";
    const inverse = up ? "−" : "+";
    const tasks = [
        `${number} ${op} ${format(a)} = ___`,
        up ? `${result(b)} − ${number} = ___` : `${number} − ${result(b)} = ___`,
        `${number} ${op} ___ = ${result(c)}`,
        `${result(d)} ${inverse} ___ = ${number}`,
        `___ ${op} ${format(e)} = ${result(e)}`
    ];
    if (grade >= 2) {
        const factor = grade === 2 ? 2 : 5;
        tasks[4] = value <= limit / factor
            ? `${number} · ${factor} = ___`
            : `${number} : ${factor} = ___ Rest ___`;
    }
    return { facts, tasks };
}
