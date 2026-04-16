const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');

const cookie = require('cookie'); // Für Websockets

const cors = require('cors');

const http = require('http');
const io = require('socket.io');

const { verifyToken } = require('./src/Auth/JWT/jwt.config');
const { sendMessage, getMessages } = require('./src/Model/Message-model');

const app = express();
const server = http.createServer(app);
const socketServer = io(server);
const PORT = 4000;

app.use(cors({
    origin: 'http://localhost:5000',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use((req, res, next) => { checkUser('http', {req, res, next} ) }, express.static(path.join(__dirname, '../build')));

// Middleware zur Überprüfung des JWT-Tokens in den Cookies für Socket.IO-Verbindungen

socketServer.use((socket, next) => {
    checkUser('socket', { socket, next });
});

function checkUser(connectionType, params) {

    if(connectionType === 'http') {
        const { req, res, next } = params;
        checkCookie(req, res, next);

    } else if(connectionType === 'socket') {
        const { socket, next } = params;
        const cookies = cookie.parse(socket.handshake.headers.cookie || '');
        
        if(verifyToken(cookies.token)) {
            console.log('Socket.IO-Handshake erfolgreich authentifiziert');
            return next();
        } else {
            console.log('Cookies im Socket.IO-Handshake:', cookies);
            return next(new Error('Authentication error'));
        }
    } else {
        throw new Error('Invalid connection type');
    }
}

function checkCookie(req, res, next) {
    const token = req.cookies.token;            

    try {

        if(verifyToken(token)) {
            next();
        } else {
            res.status(401).json({ message: 'Authentication failed or token expired' });
        }

    } catch(error) {
        console.error(`Bei der Tokenüberprüfung ist etwas schief gelaufen ${error}`);
    }
}


app.get('/chatapp',  checkCookie,  (req, res) => {
    res.set('Cache-Control', 'no-store, no-cache');
    return res.sendFile(path.join(__dirname, '../build/index.html'));
});

app.get('userData', checkCookie, (req, res) => {
    res.set('Cache-Control', 'no-store, no-cache');
    const token = req.cookies.token;
    const userData = verifyToken(token);
    res.json({ userData });
});

app.get('handleContacts', checkCookie, (req, res) => {
    res.set('Cache-Control', 'no-store, no-cache');
    const requestedUserId = req.query.userId;
    res.json({ message: `Contacts for user ${requestedUserId}` });
});

app.get('/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ message: 'Logged out successfully' });
});


// Hier weitermachen mit WebSocket-Implementierung
socketServer.on('connection', (socket) => {
    let userId = 1;
    chatroomId = 1;
    console.log('Ein Benutzer hat sich verbunden');

    getMessages(chatroomId)
    .then((rows) => {
        socket.emit('messageHistory', rows);
    })
    .catch((err) => {
        console.warn('Fehler beim Abrufen der Nachrichten aus der Datenbank: ' + err)
    });

    socket.on('message', (data) => {
        if(sendMessage(chatroomId, userId, data)) {
            console.log('Nachricht erfolgreich in die Datenbank eingefügt')
        }
        
        getMessages(chatroomId) 
        .then((messages) => {
            console.log('Aktuelle Nachrichten im Chatroom:', messages);
            console.log('Socket.id = ' + socket.id);
            socketServer.emit('messageHistory', messages);

        }).catch((err) => {

            console.warn('Fehler beim Abrufen der Nachrichten aus der Datenbank: ' + err)
        });
        // socketServer.emit('message', `Nachricht von einem Benutzer: ${data}`); // Broadcast an alle Clients
    });
});



server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
