// initialization.js - Loads and displays entries on page load

window.onload = function() {
    const entries = loadFromStorage();
    entries.forEach(entry => renderEntry(entry.name, entry.learn));
};
