const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Import the sequelize instance

const Permission = sequelize.define('Permission', {
    permission_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        notnull: true,
    },
    permission_name: {
        type: DataTypes.STRING,
        notNull: true,
    },
    created_at: {
        type: DataTypes.DATE,
        notnull: true,
    },
    updated_at: {
        type: DataTypes.DATE,

    },
}, {
    tableName: 'permission', // The name of the table in your database
});

module.exports = Permission;
