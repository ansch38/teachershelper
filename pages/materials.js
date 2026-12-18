const materialGroups = {
    "✂ Basteln": [
        "Schere",
        "Kleber",
        "Tonpapier",
        "Laminierfolien"
    ],
    "📖 Deutsch": [
        "Arbeitsblätter",
        "Lesebuch",
        "Silbenkarten",
        "Bildkarten"
    ],
    "➕ Mathematik": [
        "Würfel",
        "Lineal",
        "Rechenrahmen",
        "Zwanzigerfeld"
    ],
    "🎨 Kunst": [
        "Filzstifte",
        "Wasserfarben",
        "Pinsel",
        "Malkittel"
    ]
};

let selectedMaterials = loadData("selectedMaterials", []);

function renderMaterials() {
    let html = `
        <div class="materials-page">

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
                    ${material}
                </label>
            `;
        });

        html += `</details>`;
    });

    html += `
            </section>

            <button
                id="toggleButton"
                class="panel-toggle"
                onclick="toggleSelectionPanel()">
                ◀
            </button>

            <section class="selected-area">
                <h2>Ausgewählte Materialien</h2>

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
    if (checked) {
        if (!selectedMaterials.includes(material)) {
            selectedMaterials.push(material);
        }
    } else {
        selectedMaterials = selectedMaterials.filter(item => item !== material);
    }

    saveData("selectedMaterials", selectedMaterials);
    updateMaterialList();
}

function updateMaterialList() {
    const list = document.getElementById("materialList");

    if (!list) return;

    if (selectedMaterials.length === 0) {
        list.innerHTML = `<p class="empty-list">Noch nichts ausgewählt.</p>`;
        return;
    }

    list.innerHTML = selectedMaterials.map(material => `
        <div class="selected-material">
            📦 ${material}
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

    panel.classList.toggle("collapsed");

    if (panel.classList.contains("collapsed")) {
        button.innerHTML = "▶";
    } else {
        button.innerHTML = "◀";
    }

}

function clearMaterials() {
    selectedMaterials = [];
    saveData("selectedMaterials", selectedMaterials);
    updateMaterialList();
    restoreMaterialCheckboxes();
}