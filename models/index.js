const
    fs = require('fs'),
    { Sequelize } = require('sequelize');

// create Sequelize instance
// - Production (Render) : PostgreSQL hébergé (Neon), via la variable d'environnement DATABASE_URL
// - Développement local : fichier SQLite, si DATABASE_URL n'est pas défini
const sequelize = process.env.DATABASE_URL
    ? new Sequelize(process.env.DATABASE_URL, {
        dialect: 'postgres',
        dialectOptions: { ssl: { require: true, rejectUnauthorized: false } },
        logging: false
    })
    : new Sequelize({
        dialect: 'sqlite',
        storage: 'db.sqlite'
    });

const db = {};

// read the files of the current directory
fs.readdirSync(__dirname)
    .filter(filename => filename !== 'index.js')
    .forEach(filename => {
        const model = require('./' + filename)(sequelize);
        db[model.name] = model;
    });

// go through each entry of the db object
Object.keys(db).forEach(modelName => {
    db[modelName].associate(db);
});

// sync the DB (une seule fois : init-db attend cette même promesse au lieu de relancer un sync en parallèle)
db.ready = sequelize.sync();
db.ready.catch(err => console.error('Database sync failed:', err));

// expose the db object and sequelize instance
db.sequelize = sequelize;
module.exports = db;