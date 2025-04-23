const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db.js'); // Import the sequelize instance

const Appointment = sequelize.define('Appointment', {
    blacklist_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: false,     kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk
    },
    blocked_at: {
        type: DataTypes.DATETIME,
        allowNull: false,
    },
    blocked_by_user_id: {
        type: DataTypes.INTEGER,
        unique: false,
        allowNull: false,
    },
    reason: {
        type: DataTypes.STRING,
        unique: false,
        allowNull: false,
    },
}, {
    tableName: 'blacklist', // The name of the table in your database
});

module.exports = Appointment;
