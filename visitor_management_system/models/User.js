const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db.js'); // Import the sequelize instance

const User = sequelize.define('User', {
    user_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
  },
  password: {
    type: DataTypes.STRING,
  },
  first_name: {
    type: DataTypes.STRING,
  },
  last_name: {
    type: DataTypes.STRING,
  },
  email: {
    type: DataTypes.STRING,
  },
  contact: {
    type: DataTypes.STRING,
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
  Notification_notification_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  Notification_user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  Notification_checkin_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  Notification_token_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  Notification_visitor_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
}, {
  tableName: 'User', // The name of the table in your database
});

module.exports = User;
