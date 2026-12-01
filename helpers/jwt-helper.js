const jwt = require('jsonwebtoken');
// Clé de signature : variable d'environnement JWT_SECRET en production
const PRIVATE_KEY = process.env.JWT_SECRET || "private_key";

module.exports = {
    // Le token ne contient que l'identifiant : les autres données sont relues en base (middlewares/user.js)
    sign: (user) => {
        return jwt.sign({ id: user.id }, PRIVATE_KEY, { expiresIn: '24h' })
    },
}