const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db.js'); // Import the sequelize instance

const VisitorRestriction = sequelize.define('VisitorRestriction', {
    visitor_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
  },
  token_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
  },
  restricted_attempt_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
  }
}, {
  tableName: 'VisitorRestriction', // The name of the table in your database
});

module.exports = VisitorRestriction;
