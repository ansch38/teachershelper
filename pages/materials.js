const materialGroups = {
    "Basteln": [
        "Schere",
        "Kleber",
        "Tonpapier",
        "Laminierfolien"
    ],
    "Deutsch": [
        "Arbeitsblätter",
        "Lesebuch",
        "Silbenkarten",
        "Bildkarten"
    ],
    "Mathematik": [
        "Würfel",
        "Lineal",
        "Rechenrahmen",
        "Zwanzigerfeld"
    ],
    "Kunst": [
        "Filzstifte",
        "Wasserfarben",
        "Pinsel",
        "Malkittel"
    ]
};

let selectedMaterials = [];
function loadSelectedMaterials() {
    const saved = loadData("selectedMaterials", []);
    if (!Array.isArray(saved)) throw new Error();
    const available = Object.values(materialGroups).flat();
    return saved.filter(item => available.includes(item));
}

function materialLabel(material, pictures) {
    return (pictures ? schoolPicture(material) : "") + material;
}

function renderMaterials() {
    let pictures;
    try {
        selectedMaterials = loadSelectedMaterials();
        pictures = schoolClass(loadData("school.current", ""))?.grade !== 4;
    } catch {
        return '<p role="alert">Materialien oder Klasse konnten nicht geladen werden.</p>';
    }
    let html = `
        <div class="materials-page" data-pictures="${pictures}">

            <section class="material-selection" id="selectionPanel">
                <div class="panel-header">
                    <h2>Materialien</h2>
                </div>
    `;

    Object.keys(materialGroups).forEach(groupName => {
        html += `
            <details class="material-group" open>
                <summary>${groupName}</summary>
        `;

        materialGroups[groupName].forEach(material => {
            html += `
                <label class="material-item">
                    <input
                        type="checkbox"
                        data-material="${material}"
                        onchange="toggleMaterial('${material}', this.checked)">
                    ${materialLabel(material, pictures)}
                </label>
            `;
        });

        html += `</details>`;
    });

    html += `
            </section>

            <button
                id="toggleButton"
                class="panel-toggle" aria-controls="selectionPanel"
                aria-expanded="true" aria-label="Materialauswahl ausblenden"
                onclick="toggleSelectionPanel()">
                ‹
            </button>

            <section class="selected-area">
                <h2>Ausgewählte Materialien</h2>

                <p role="alert"></p>
                <div id="materialList" class="selected-materials"></div>

                <button class="clear-button" onclick="clearMaterials()">
                    Auswahl leeren
                </button>
            </section>

        </div>
    `;

    return html;
}

function toggleMaterial(material, checked) {
    const next = selectedMaterials.filter(item => item !== material);
    if (checked) next.push(material);
    saveMaterials(next);
}

function storeMaterialSelection(next, status) {
    try {
        saveData("selectedMaterials", next);
        selectedMaterials = next;
        status.textContent = "";
        return true;
    } catch {
        status.textContent = "Die Auswahl konnte nicht gespeichert werden.";
        return false;
    }
}

function saveMaterials(next) {
    storeMaterialSelection(next, document.querySelector(".selected-area [role=alert]"));
    restoreMaterialCheckboxes();
    updateMaterialList();
}

function updateMaterialList() {
    const list = document.getElementById("materialList");

    if (!list) return;

    displayMaterials(list, selectedMaterials, list.closest(".materials-page").dataset.pictures === "true");
}

function displayMaterials(list, materials, pictures) {
    if (materials.length === 0) {
        list.innerHTML = `<p class="empty-list">Noch nichts ausgewählt.</p>`;
        return;
    }

    list.innerHTML = materials.map(material => `
        <div class="selected-material">
            ${materialLabel(material, pictures)}
        </div>
    `).join("");
}

function restoreMaterialCheckboxes() {
    const checkboxes = document.querySelectorAll("[data-material]");

    checkboxes.forEach(checkbox => {
        checkbox.checked = selectedMaterials.includes(checkbox.dataset.material);
    });
}

function toggleSelectionPanel() {

    const panel = document.getElementById("selectionPanel");
    const button = document.getElementById("toggleButton");

    panel.hidden = !panel.hidden;
    button.textContent = panel.hidden ? "›" : "‹";
    button.setAttribute("aria-expanded", String(!panel.hidden));
    button.setAttribute("aria-label", panel.hidden ? "Materialauswahl einblenden" : "Materialauswahl ausblenden");
}

function clearMaterials() {
    saveMaterials([]);
}
