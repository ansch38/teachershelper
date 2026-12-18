let wheelEntries = loadData("wheelEntries", [
    "Pizza",
    "Burger",
    "Döner",
    "Sushi"
]);

let wheelRotation = 0;
let wheelSpinning = false;

const wheelColors = [
    "#d1e4da", "#f0d7d4", "#d0dfea", "#f4e6c6", "#dfd7eb",
    "#f1dcca", "#c5e1e3", "#efd6e4", "#dbe6ca", "#eadbc6"
];

function renderWheel() {
    return `
        <h2>Glücksrad</h2>

        <div class="wheel-page">

            <section class="card wheel-editor-card">
                <div class="roster planner">
                    ${classPicker()}
                    <button class="accent" id="use-present">Anwesende übernehmen</button>
                    <p role="status"></p>
                </div>
                <h3>Eintragungen</h3>
                <p>Ein Eintrag pro Zeile:</p>

                <textarea id="wheelInput"></textarea>

                <button class="primary-button" onclick="createWheel()">
                    Glücksrad erstellen
                </button>
            </section>

            <section class="card wheel-display-card">
                <div class="wheel-container">
                    <div class="pointer"></div>
                    <canvas id="wheelCanvas" width="500" height="500"></canvas>
                </div>

                <button class="spin-button" onclick="spinWheel()">
                    Drehen
                </button>

                <div id="wheelResult" class="wheel-result"></div>
            </section>

        </div>
    `;
}

function createWheel() {
    const input = document.getElementById("wheelInput");

    if (wheelSpinning) return;
    const entries = input.value
        .split("\n")
        .map(entry => entry.trim())
        .filter(entry => entry !== "");

    saveData("wheelEntries", entries);
    wheelEntries = entries;
    document.getElementById("wheelResult").textContent = "";

    drawWheel();
}

function drawWheel() {
    const canvas = document.getElementById("wheelCanvas");

    if (!canvas) return;


    const ctx = canvas.getContext("2d");

    const centerX = 250;
    const centerY = 250;
    const radius = 250;

    ctx.clearRect(0, 0, 500, 500);
    if (!wheelEntries.length) return;

    const anglePerSegment = (2 * Math.PI) / wheelEntries.length;

    for (let i = 0; i < wheelEntries.length; i++) {
        const startAngle = i * anglePerSegment;
        const endAngle = startAngle + anglePerSegment;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);

        ctx.fillStyle = wheelColors[i % wheelColors.length];
        ctx.fill();

        ctx.strokeStyle = "white";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.save();

        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + anglePerSegment / 2);

        ctx.textAlign = "right";
        ctx.fillStyle = "#263b40";
        ctx.font = "bold 20px Quicksand, sans-serif";

        ctx.fillText(wheelEntries[i], radius - 20, 7, 170);

        ctx.restore();
    }
}

function spinWheel() {
    const canvas = document.getElementById("wheelCanvas");
    const result = document.getElementById("wheelResult");

    if (!canvas || !result) return;
    if (wheelSpinning || !wheelEntries.length) return;
    if (wheelEntries.length === 1) {
        result.textContent = "🎉 Gewinner: " + wheelEntries[0];
        return;
    }

    wheelSpinning = true;
    result.innerText = "";

    const extraRotation = 3600 + Math.random() * 3600;

    wheelRotation += extraRotation;

    const duration = 7000;
    const start = performance.now();
    const startRotation = wheelRotation - extraRotation;

    function animate(time) {
        const progress = Math.min((time - start) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);

        const current = startRotation + (extraRotation * easeOut);

        canvas.style.transform = `rotate(${current}deg)`;

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            const normalized = (current % 360 + 360) % 360;
            const segmentAngle = 360 / wheelEntries.length;

            const pointerAngle = (270 - normalized + 360) % 360;

            const winningIndex = Math.floor(pointerAngle / segmentAngle);

            result.innerText = "🎉 Gewinner: " + wheelEntries[winningIndex];

            wheelSpinning = false;
        }
    }

    requestAnimationFrame(animate);
}