let attendanceClock;
const pages = {
    about: renderAbout,
    settings: renderSettings,
    classes: renderClasses,
    attendance: renderAttendance,
    dashboard: renderDashboard,
    number: renderNumber,
    calendar: renderCalendar,
    counter: renderCounter,
    timetable: renderTimetable,
    materials: renderMaterials,
    wheel: renderWheel,
    timer: renderTimer
};

function showPage(page) {
    const managing = page === "classes" || page === "timetable";
    clearInterval(attendanceClock);
    clearInterval(numberClock);
    clearInterval(dashboardClock);
    clearInterval(timetableClock);
    const app = document.getElementById("app");
    const toggle = document.getElementById("nav-toggle");
    if (toggle.getAttribute("aria-expanded") === "true") {
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
    }
    document.getElementById("time-actions")?.close();
    document.getElementById("dashboard-options")?.close();
    app.scrollTop = 0;

    if (!pages[page]) {
        app.innerHTML = "<h2>Seite nicht gefunden</h2>";
        return;
    }

    app.innerHTML = (managing ? managementMenu(page) : "") + pages[page]();
    if (managing || page === "settings") {
        for (const tab of app.querySelectorAll("[data-section]")) {
            tab.onclick = () => showPage(tab.dataset.section);
        }
    }

    for (const button of navigation) {
        if (button.dataset.page === (managing ? "settings" : page)) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
    }
    if (["classes", "attendance", "wheel"].includes(page)) initRoster(page);
    if (page === "settings") initSettings();
    if (page === "number") initNumber();
    if (page === "calendar") initCalendar();
    if (page === "counter") initCounter();

    if (page === "dashboard") {
        initDashboard();
    }

    if (page === "timetable") {
        initTimetable();
    }

    if (page === "materials") {
        updateMaterialList();
        restoreMaterialCheckboxes();
    }

    if (page === "wheel") {
        document.getElementById("wheelInput").value = wheelEntries.join("\n");
        drawWheel();
        document.fonts.ready.then(() => {
            if (document.getElementById("wheelCanvas")) drawWheel();
        });
    }

    if (page === "timer") {
        updateTimerDisplay();
        updateStopwatchDisplay();
    }
}

const menuButton = document.getElementById("nav-toggle");
menuButton.onclick = () => {
    menuButton.setAttribute("aria-expanded", menuButton.getAttribute("aria-expanded") !== "true");
};
const navigation = document.querySelectorAll("nav [data-page]");
for (const button of navigation) button.onclick = () => showPage(button.dataset.page);
try {
    applyTheme(loadData("theme", "coast"));
} catch {
    applyTheme("coast");
}
showPage("dashboard");
showStorageNotice();