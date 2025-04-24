const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db.js'); // Import the sequelize instance

const UserType = sequelize.define('UserType', {
    user_type_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_type: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: 'User_Type', // The name of the table in your database
});

module.exports = UserType;
