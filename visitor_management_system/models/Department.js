const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Import the sequelize instance

const Department = sequelize.define('Department', {
    department_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        notnull: true,
        unique: true
    },
    department_name: {
        type: DataTypes.STRING,
        notNull: true,
        unique: true,
    },

}, {
    tableName: 'department', // The name of the table in your database
});

module.exports = Department;
