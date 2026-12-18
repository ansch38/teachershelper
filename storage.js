function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function loadData(key, fallbackValue) {
    const saved = localStorage.getItem(key);

    if (!saved) {
        return fallbackValue;
    }

    return JSON.parse(saved);
}