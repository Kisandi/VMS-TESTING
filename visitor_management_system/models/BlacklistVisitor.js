const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Import the sequelize instance

const BlacklistVisitor = sequelize.define('BlacklistVisitor', {
    blacklist_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        notnull: true,
    },
    vistor_id: {
        type: DataTypes.INTEGER,
        notNull: true,
    },

}, {
    tableName: 'blacklistvisitor', // The name of the table in your database
});

module.exports = BlacklistVisitor;
