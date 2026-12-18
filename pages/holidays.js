const federalStates = {
    BW: "Baden-Württemberg", BY: "Bayern", BE: "Berlin", BB: "Brandenburg",
    HB: "Bremen", HH: "Hamburg", HE: "Hessen", MV: "Mecklenburg-Vorpommern",
    NI: "Niedersachsen", NW: "Nordrhein-Westfalen", RP: "Rheinland-Pfalz",
    SL: "Saarland", SN: "Sachsen", ST: "Sachsen-Anhalt", SH: "Schleswig-Holstein", TH: "Thüringen"
};

function timetableOptions() {
    return `<dialog id="preferences" aria-label="Stundenplaneinstellungen">
        <h3>Stundenplan einstellen</h3>
        <button id="hours">Unterrichtszeiten und Pausen</button>
        <form>
            <label>Standardansicht
                <select name="view"><option value="week">Woche</option><option value="day">Tag</option></select>
            </label>
            <label>Bundesland
                <select name="region"><option value="">Bitte auswählen</option>
                    ${Object.entries(federalStates).map(([code, name]) =>
                        `<option value="${code}">${name}</option>`).join("")}
                </select>
            </label>
            <label class="tools"><input type="checkbox" name="holidays"> Schulferien einblenden</label>
            <small>Ferienzeiten von <a href="https://openholidaysapi.org/" target="_blank" rel="noreferrer">OpenHolidays API</a> (ODbL)</small>
            <p role="alert"></p>
            <div class="tools"><button type="button" class="cancel">Abbrechen</button><button class="accent">Speichern</button></div>
        </form>
    </dialog>`;
}

function holidayDisplay(root) {
    const message = root.querySelector("#holiday-message");
    const cache = new Map();
    let pending;
    return async function show(days, options) {
        pending?.abort();
        pending = null;
        message.textContent = "";
        if (!options.holidays || !federalStates[options.region]) return;
        const request = new AbortController();
        pending = request;
        const query = new URLSearchParams({
            countryIsoCode: "DE", subdivisionCode: "DE-" + options.region,
            languageIsoCode: "DE", validFrom: days[0], validTo: days[days.length - 1]
        }).toString();
        const timeout = setTimeout(() => request.abort(), 10000);
        try {
            let holidays = cache.get(query);
            if (!holidays) {
                message.textContent = "Ferien werden geladen …";
                const response = await fetch("https://openholidaysapi.org/SchoolHolidays?" + query,
                    { signal: request.signal, referrerPolicy: "no-referrer" });
                if (!response.ok) throw Error();
                holidays = await response.json();
                if (!Array.isArray(holidays)) throw Error();
                cache.set(query, holidays);
            }
            if (request !== pending || !root.isConnected) return;
            const headers = root.querySelectorAll("thead th");
            days.forEach((day, i) => {
                for (const holiday of holidays) {
                    if (holiday.startDate <= day && day <= holiday.endDate) {
                        const badge = document.createElement("span");
                        badge.className = "holiday";
                        badge.textContent = holiday.name?.[0]?.text || "Schulferien";
                        headers[i+1].append(badge);
                    }
                }
            });
            message.textContent = federalStates[options.region] + " · " +
                (root.querySelector(".holiday") ? "Ferien laut OpenHolidays" : "Keine Ferien gemeldet");
        } catch {
            if (request === pending && root.isConnected) message.textContent = "Schulferien konnten nicht geladen werden.";
        } finally {
            clearTimeout(timeout);
        }
    };
}
