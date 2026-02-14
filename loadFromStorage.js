// loadFromStorage.js - Loads guest entries from localStorage

function loadFromStorage() {
    const savedData = localStorage.getItem('guestbook_entries');
    if (savedData) {
        return JSON.parse(savedData);
    }
    return [];
}
