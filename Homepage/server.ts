import path from 'path';
import cors from 'cors';

import express from 'express';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.static(path.join(__dirname, './src')));

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '../src/login.html'));

});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Open http://localhost:${PORT}/login to access the login page`);
}); 