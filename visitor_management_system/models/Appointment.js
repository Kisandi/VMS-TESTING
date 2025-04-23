const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db.js'); // Import the sequelize instance

const Appointment = sequelize.define('Appointment', {
    appointment_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: false,     
    },
    created_at: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    requested_date_time: {
        type: DataTypes.DATE,
        unique: false,
        allowNull: false,
    },
    purpose: {
        type: DataTypes.STRING,
        unique: false,
        allowNull: false,
    },
    duration: {
        type: DataTypes.STRING,
        unique: false,
        allowNull: false,
    },
    approval_status: {
        type: DataTypes.STRING,
        unique: false,
        allowNull: false,
    },
}, {
    tableName: 'appointment', // The name of the table in your database
});

module.exports = Appointment;
