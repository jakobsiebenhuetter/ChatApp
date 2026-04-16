const jwt = require('jsonwebtoken');
require('dotenv').config();

const createToken = () => {

    const token = jwt.sign({ name: 'Jakob'}, process.env.JWT_SECRETKEY);
    return token;
};

const verifyToken = (token) => {
    try {
        jwt.verify(token, process.env.JWT_SECRETKEY);
    } catch (error) {
        return false;
    }
    return true;
};

module.exports = { createToken: createToken, verifyToken: verifyToken };