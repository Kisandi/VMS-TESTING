const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db.js'); // Import the sequelize instance

const RestrictNotification = sequelize.define('RestrictNotification', {
    notification_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  restricted_attempt_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
}, {
  tableName: 'RestrictedNotification', // The name of the table in your database
});

module.exports = RestrictNotification;
