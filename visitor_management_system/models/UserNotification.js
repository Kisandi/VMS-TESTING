const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db.js'); // Import the sequelize instance

const UserNotification = sequelize.define('UserNotification', {
    sender_user_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  token_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  department_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  user_type_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  notification_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  checkin_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  visitor_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  reciever_user_id: {
    type: DataTypes.INTEGER,
  },
  notification_status: {
    type: DataTypes.STRING,
  }
}, {
  tableName: 'UserNotification', // The name of the table in your database
});

module.exports = UserNotification;
