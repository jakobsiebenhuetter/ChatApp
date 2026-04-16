
const express = require('express');
const session = require('express-session');
const passportConfig = require('./src/Auth/OAuth/auth.config');
const cookieParser = require('cookie-parser');
const db = require('./src/db/db.config');
const cors = require('cors');
require('dotenv').config();

const { createToken } = require('./src/Auth/JWT/jwt.config');

const app = express();

// CORS für alle Routen inkl. Preflight explizit erlauben
app.use(cors({
    origin: ['http://localhost:4000', 'http://localhost:5000'],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// app.use(session({
//     secret: process.env.OAUTH_SECRETKEY,
//     resave: false,
//     saveUninitialized: true
// }));

// app.use(passportConfig.initialize());
// app.use(passportConfig.session());

// app.get('/google', passportConfig.authenticate('google', {
//     scope: ['profile']
// }));

// app.get('/google/redirect', passportConfig.authenticate('google'), (req, res) => {
//     res.send('<h1>Login Successful</h1><p>Welcome, ' + '</p>');
// });

app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else if (row) {
            res.status(400).send('User already exists');
        } else {
            // Hier noch bcrypt verwenden
            db.run('INSERT INTO users (username, password) VALUES (?, ?)', [username, password], (err) => {
                if (err) {
                    console.error(err.message);
                    res.status(500).send('Internal Server Error');
                } else {
                    res.send('User registered successfully');
                }
            });
        }
    })
})

app.post('/login', (req, res) => {

    // Hier encrypst verwenden
    db.get('SELECT * FROM users WHERE username = ? AND password = ?', [req.body.payload.username, req.body.payload.password], (err, row) => {
        if (err) {
            console.error(err.message);
            res.status(500).json({ message: 'Fehler' });
        }

        if (row) {
            const token = createToken();
            console.log(`Erstellter Token: ${token}`);
            res.cookie('token', token, 
                {
                    maxAge: 900000, // Gültigkeit in Millisekunden (hier 15 Min)
                    httpOnly: true, // Sicherheit: JS im Browser kann den Cookie nicht lesen
                    secure: false,   // Cookie wird nur über HTTPS gesendet
                    sameSite: 'strict', // Schutz gegen CSRF-Angriffe
                    domain: 'localhost'
                }
            );

            res.json({ message: 'Login erfolgreich', success: true, token: token });

        } else {

            if(req.cookies.token) {
                res.clearCookie('token')
            }

            res.json({ message: 'Bitte registrieren', success: false });
        }
    })
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
