const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const basename = path.basename(__filename);
const config = require('../config/config.json');
const db = {};

const env = process.env.NODE_ENV || 'development';
const sequelize = new Sequelize(config[env].database, config[env].username, config[env].password, {
  host: config[env].host,
  dialect: config[env].dialect,
  define: {
    underscored: false, // This ensures column names use camelCase
    freezeTableName: false, // This allows Sequelize to pluralize table names
  },
});


fs.readdirSync(__dirname)
  .filter((file) => file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js')
  .forEach((file) => {
    console.log(`Processing file: ${file}`); // Log the file being processed
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    
    if (!model) {
      console.error(`Model not found in file: ${file}`);
    } else {
      console.log(`Loading model: ${model.name}`);
      db[model.name] = model;
    }
  });
  // console.log(Object.keys(db));
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
