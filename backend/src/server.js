
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { database, connectDatabase } = require('./config/database');

// Importar modelos
const Usuario = require('./models/Usuario');

// Importar rutas
const usuarioRoutes = require('./routes/usuarioRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas principales
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Bienvenido a nuestra API',
        estado: 'Servidor funcionando correctamente'
    });
});

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        mensaje: 'API funcionando correctamente'
    });
});

// Rutas de usuarios
app.use('/api/usuarios', usuarioRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDatabase();

        // Crear tablas si no existen
        //await database.sync();

        console.log('Tablas sincronizadas correctamente');

        app.listen(PORT, () => {
            console.log(`Servidor iniciado en http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Error al iniciar la aplicación:', error.message);
        process.exit(1);
    }
};

startServer();