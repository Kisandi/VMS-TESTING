const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Import the sequelize instance

const CheckinCheckout = sequelize.define('CheckinCheckout', {
    checkin_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        notnull: true,
        unique: true,
    },
    checkin_time: {
        type: DataTypes.DATE,
        notnull: true,
    },
    checkout_time: {
        type: DataTypes.DATE,
        notnull: true,
    },

}, {
    tableName: 'checkin_checkout', // The name of the table in your database
});

module.exports = CheckinCheckout;
