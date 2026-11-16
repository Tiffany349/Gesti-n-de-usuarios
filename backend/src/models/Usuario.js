const { DataTypes } = require('sequelize');
const { database } = require('../config/database');

const Usuario = database.define('Usuario', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre:{
        type: DataTypes.STRING(100),
        allowNull: false
    },
    correo: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    edad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate:{
            min:1,
            max: 120
        }
    }
}, {
    tableName: 'usuarios',
    timestamps: true
});
module.exports = Usuario;