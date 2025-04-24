const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db.js'); // Import the sequelize instance

const RFIDToken = sequelize.define('RFIDToken', {
    token_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  issued_at: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  expired_at: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  attempt_id: {
    type: DataTypes.INTEGER,
  },
  visitor_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
}, {
  tableName: 'RFID_Token', // The name of the table in your database
});

module.exports = RFIDToken;
