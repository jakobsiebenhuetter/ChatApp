const sqlite3 = require('sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'Database.sqlite.db');
let db = new sqlite3.Database(dbPath, (error) => {
    if(error) {
        console.error(error.message);
    }
})

db.run('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, password TEXT, created_at DEFAULT CURRENT_TIMESTAMP)', (err) => {
    if(err) {
        console.error('Das ist ein Fehler ' + err);
    } else {
        console.log(this);
    }
});


db.run('CREATE TABLE IF NOT EXISTS chatroom (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, created_at DEFAULT CURRENT_TIMESTAMP)', (err) => {
    if(err) {
        console.error('Das ist ein Fehler ' + err);
    } else {
        console.log(this);
    };
});

db.run('CREATE TABLE IF NOT EXISTS userchatroom (id INTEGER PRIMARY KEY AUTOINCREMENT, userid INTEGER, chatroomid INTEGER, created_at DEFAULT CURRENT_TIMESTAMP)', (err) => {
    if(err) {
        console.error('Das ist ein Fehler ' + err);
    } else {
        console.log(this);
    };
});

db.run('CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, userid INTEGER, chatroomid INTEGER, message TEXT, created_at DEFAULT CURRENT_TIMESTAMP)', (err) => {
    if(err) {
        console.error('Das ist ein Fehler ' + err);
    } else {
        console.log(this);
    };
});


module.exports = db;