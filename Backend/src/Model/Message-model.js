const db = require('../db/db.config');

function sendMessage(roomId, userId, message) {
    // Hier auch mit Promises arbeiten
    db.run('INSERT INTO messages (chatroomid, userid, message) VALUES (?, ?, ?)', [roomId, userId, message], (err) => {
        if(err) {
            console.warn('Fehler beim Einfügen der Nachricht in die Datenbank: ' + err);
            return false;
        }
    });
    return true;
}

function getUserById(userId) {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM users WHERE id = ?', [userId], (err, rows) => {
            if(err) {
                reject(err);
            } else {
                resolve(rows);
            }
        })
    })
}

function checkPassword(username, password) {}

function getMessages(roomId) {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM messages', (err, rows) => {
        if(err) {
            reject(err);
        } else {
            resolve(rows);
        }
    });
});
}
       

module.exports = {
    sendMessage,
    getMessages,
    getUserById,
};