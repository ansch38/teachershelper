let timerSeconds = 300;
let timerRemaining = timerSeconds;
let timerInterval = null;
let timerPaused = false;

let stopwatchSeconds = 0;
let stopwatchInterval = null;
let stopwatchStopped = false;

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
    timerSeconds = seconds;
    resetTimer();
}

function startTimer() {
    if (timerInterval || timerRemaining <= 0) return;

    timerPaused = false;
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
    if (timerInterval === null) return;
    timerPaused = timerRemaining > 0;
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimerDisplay();
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerPaused = false;
    timerRemaining = timerSeconds;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const display = document.getElementById("timerDisplay");
    const countdown = document.getElementById("dashboard-timer");
    if (display) display.textContent = formatTime(timerRemaining);
    if (countdown) {
        countdown.hidden = timerInterval === null && !timerPaused;
        countdown.textContent = (timerPaused ? "Timer pausiert " : "Timer ") + formatTime(timerRemaining);
        const dialog = document.getElementById("time-actions");
        if (countdown.hidden && dialog.open && dialog.dataset.source === "timer") dialog.close();
    }
}

function startStopwatch() {
    if (stopwatchInterval) return;

    stopwatchStopped = false;
    stopwatchInterval = setInterval(() => {
        stopwatchSeconds++;
        updateStopwatchDisplay();
    }, 1000);
    updateStopwatchDisplay();
}

function pauseStopwatch() {
    if (stopwatchInterval === null) return;
    stopwatchStopped = true;
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
    updateStopwatchDisplay();
}

function resetStopwatch() {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
    stopwatchStopped = false;
    stopwatchSeconds = 0;
    updateStopwatchDisplay();
}

function updateStopwatchDisplay() {
    const display = document.getElementById("stopwatchDisplay");
    if (display) display.textContent = formatTime(stopwatchSeconds);
    const button = document.getElementById("dashboard-stopwatch");
    if (button) {
        button.hidden = stopwatchInterval === null && !stopwatchStopped;
        button.textContent = (stopwatchStopped ? "Stoppuhr gestoppt " : "Stoppuhr ") + formatTime(stopwatchSeconds);
    }
}

function initDashboardTimers() {
    const dialog = document.getElementById("time-actions");
    const toggle = document.getElementById("time-toggle");
    const reset = document.getElementById("time-reset");

    // Auch beim Umbruch der Kopfzeile oder Ablauf des anderen Timers am Auslöser bleiben.
    function positionMenu(button) {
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

    function openActions(source, title, label, action, cancel) {
        dialog.dataset.source = source;
        document.getElementById("time-title").textContent = title;
        toggle.textContent = label;
        toggle.onclick = () => {
            dialog.close();
            action();
        };
        reset.onclick = () => {
            dialog.close();
            cancel();
        };
        dialog.showModal();
        const button = document.getElementById("dashboard-" + source);
        const reposition = () => positionMenu(button);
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

    document.getElementById("time-close").onclick = () => dialog.close();
    document.getElementById("dashboard-timer").onclick = () => {
        openActions("timer", "Timer", timerPaused ? "Fortsetzen" : "Pause",
            timerPaused ? startTimer : pauseTimer, resetTimer);
    };
    document.getElementById("dashboard-stopwatch").onclick = () => {
        openActions("stopwatch", "Stoppuhr", stopwatchStopped ? "Fortsetzen" : "Stopp",
            stopwatchStopped ? startStopwatch : pauseStopwatch, resetStopwatch);
    };
    updateTimerDisplay();
    updateStopwatchDisplay();
}

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return String(minutes).padStart(2, "0") +
           ":" +
           String(seconds).padStart(2, "0");
}