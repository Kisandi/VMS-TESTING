const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Import the sequelize instance

const Location = sequelize.define('Location', {
    location_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        notnull: true,
    },
    Location: {
        type: DataTypes.STRING,
        notnull: true,
    },

}, {
    tableName: 'location', // The name of the table in your database
});

module.exports = Location;
