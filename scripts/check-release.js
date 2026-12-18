// Wird zusammen mit pages/about.js ausgeführt. Siehe README.md.
function checkRelease(tag) {
    const latest = projectHistory[0];
    if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(currentVersion)) {
        throw new Error("Für eine Veröffentlichung ist eine Versionsnummer ohne Entwicklungszusatz nötig.");
    }
    if (tag !== "v" + currentVersion || latest.version !== currentVersion) {
        throw new Error("Git-Tag, App-Version und neuester Versionseintrag müssen übereinstimmen.");
    }
    if (projectHistory.some(entry => entry.date > latest.date)) {
        throw new Error("Ein neuerer Eintrag steht vor der aktuellen Version auf der Infoseite.");
    }
    const html = renderAbout();
    if (!html.includes(`id="app-version">${currentVersion}</strong>`) ||
        !html.split("<article>")[1]?.includes(`/releases/tag/${tag}"`)) {
        throw new Error("Die Infoseite zeigt eine abweichende Version oder einen falschen Release-Link.");
    }
}

checkRelease(process.env.RELEASE_TAG);
