const { exec } = require('child_process');

// Ein eindeutiger Präfix, damit wir nicht versehentlich andere CMDS schließen
const SESSION_ID = "MY_APP_SESSION_" + Date.now();

const commands = [
    { name: "Webpack", cmd: 'cd client && npx webpack' },
    { name: "Backend", cmd: 'cd Backend && node server.js' },
    { name: "Chat",    cmd: 'cd Backend && node chatapp-server.js' },
    { name: "Auth",    cmd: 'cd Homepage && npm run build' },
];

// Startet die Fenster mit einem spezifischen Titel
commands.forEach(app => {
    const fullTitle = `${SESSION_ID}_${app.name}`;
    // /K lässt das Fenster offen (für Fehler), /C schließt es bei Erfolg sofort.
    // Wir nutzen hier /K, damit du Fehler siehst, schließen es aber später via Taskkill.
    exec(`start "${fullTitle}" cmd /k "${app.cmd}"`);
});

// Funktion zum Schließen aller Fenster mit unserer SESSION_ID im Titel
function closeTerminals() {
    // Taskkill sucht nach Fenstern, deren Titel mit unserer ID beginnt
    exec(`taskkill /FI "WINDOWTITLE eq ${SESSION_ID}*" /T /F`);
}

// Reagiert auf STRG+C
process.on('SIGINT', closeTerminals);

console.log(`Drücke STRG+C, um alle ${commands.length} Fenster zu schließen.`);


