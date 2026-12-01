const jwt = require('jsonwebtoken');
// Clé de signature : variable d'environnement JWT_SECRET en production
const PRIVATE_KEY = process.env.JWT_SECRET || "private_key";

module.exports = {
    sign: (user) => {
        return jwt.sign(user.toJSON(), PRIVATE_KEY)
    },
}