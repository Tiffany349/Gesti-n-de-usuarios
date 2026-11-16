const { Sequelize } = require('sequelize');
require('dotenv').config();

const database = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'mysql'
    }
);

const connectDatabase = async () => {
    try {
        await database.authenticate();
        console.log('================================');
        console.log('Base de datos conectada correctamente');
        console.log(`Base de datos: ${process.env.DB_NAME}`);
        console.log('================================');

    }catch (error) {
        console.error('Error al conectar con MySQL:', error.message);

    }

};
module.exports = { database, connectDatabase};