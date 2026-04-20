const { Sequelize } = require('sequelize');
const path = require('path');

// SQLite will create a file named database.sqlite in the server folder
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'),
  logging: false
});

module.exports = sequelize;
