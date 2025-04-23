const { Sequelize } = require('sequelize');

// Set up Sequelize connection
const sequelize = new Sequelize('mydb', 'root', '1234', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false, // Optional, to suppress query logging
});

module.exports = sequelize;
