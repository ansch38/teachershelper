let timerSeconds = 300;
let timerRemaining = timerSeconds;
let timerInterval = null;

let stopwatchSeconds = 0;
let stopwatchInterval = null;

function renderTimer() {
    return `
        <h2>Timer & Stoppuhr</h2>

        <div class="timer-layout">

            <section class="card timer-card">
                <h3>Timer</h3>

                <div id="timerDisplay" class="timer-display">05:00</div>

                <div class="timer-buttons">
                    <button onclick="setTimer(120)">2 Min</button>
                    <button onclick="setTimer(300)">5 Min</button>
                    <button onclick="setTimer(600)">10 Min</button>
                    <button onclick="setTimer(900)">15 Min</button>
                </div>

                <div class="custom-time">
                    <input id="customMinutes" type="number" min="0" placeholder="Min">
                    <input id="customSeconds" type="number" min="0" max="59" placeholder="Sek">
                    <button onclick="setCustomTimer()">Setzen</button>
                </div>

                <div class="timer-buttons">
                    <button onclick="startTimer()">Start</button>
                    <button onclick="pauseTimer()">Pause</button>
                    <button onclick="resetTimer()">Zurücksetzen</button>
                </div>
            </section>

            <section class="card timer-card">
                <h3>Stoppuhr</h3>

                <div id="stopwatchDisplay" class="timer-display">00:00</div>

                <div class="timer-buttons">
                    <button onclick="startStopwatch()">Start</button>
                    <button onclick="pauseStopwatch()">Pause</button>
                    <button onclick="resetStopwatch()">Zurücksetzen</button>
                </div>
            </section>

        </div>
    `;
}

function setCustomTimer() {
    const minutes = Number(document.getElementById("customMinutes").value) || 0;
    const seconds = Number(document.getElementById("customSeconds").value) || 0;

    const total = minutes * 60 + seconds;

    if (total <= 0) return;

    setTimer(total);
}

function setTimer(seconds) {
    pauseTimer();
    timerSeconds = seconds;
    timerRemaining = seconds;
    updateTimerDisplay();
}

function startTimer() {
    if (timerInterval || timerRemaining <= 0) return;

    const deadline = Date.now() + timerRemaining * 1000;
    timerInterval = setInterval(() => {
        timerRemaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        if (timerRemaining === 0) {
            pauseTimer();
            alert("Timer abgelaufen!");
        } else {
            updateTimerDisplay();
        }
    }, 1000);
    updateTimerDisplay();
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimerDisplay();
}

function resetTimer() {
    pauseTimer();
    timerRemaining = timerSeconds;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const display = document.getElementById("timerDisplay");
    const countdown = document.getElementById("dashboard-timer");
    if (display) display.textContent = formatTime(timerRemaining);
    if (countdown) {
        countdown.hidden = timerInterval === null || timerRemaining <= 0;
        countdown.textContent = "⏳ " + formatTime(timerRemaining);
    }
}

function startStopwatch() {
    if (stopwatchInterval) return;

    stopwatchInterval = setInterval(() => {
        stopwatchSeconds++;
        updateStopwatchDisplay();
    }, 1000);
}

function pauseStopwatch() {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
}

function resetStopwatch() {
    pauseStopwatch();
    stopwatchSeconds = 0;
    updateStopwatchDisplay();
}

function updateStopwatchDisplay() {
    const display = document.getElementById("stopwatchDisplay");
    if (!display) return;
    display.textContent = formatTime(stopwatchSeconds);
}

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return String(minutes).padStart(2, "0") +
           ":" +
           String(seconds).padStart(2, "0");
}