const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Import the sequelize instance

const Notification = sequelize.define('Notification', {
    notification_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        notnull: true,
        unique: true,
    },
    notification_type: {
        type: DataTypes.STRING,
        notNull: true,
    },
    content: {
        type: DataTypes.STRING,
        notnull: true,
    },
    timestamp: {
        type: DataTypes.DATE,
        notnull: true,
    },
}, {
    tableName: 'notification', // The name of the table in your database
});

module.exports = Notification;
