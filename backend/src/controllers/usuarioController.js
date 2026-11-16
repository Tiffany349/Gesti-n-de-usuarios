
const Usuario = require('../models/Usuario');

// Obtener todos los usuarios
const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            order: [['id', 'DESC']]
        });

        res.status(200).json({
            success: true,
            data: usuarios
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            mensaje: 'Error al obtener usuarios'
        });
    }
};

// Registrar usuario
const crearUsuario = async (req, res) => {
    try {
        const { nombre, correo, edad } = req.body;

        if (!nombre?.trim() || !correo?.trim() || edad === undefined || edad === '') {
            return res.status(400).json({
                success: false,
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        const usuario = await Usuario.create({
            nombre: nombre.trim(),
            correo: correo.trim(),
            edad: Number(edad)
        });

        res.status(201).json({
            success: true,
            mensaje: 'Usuario registrado correctamente',
            data: usuario
        });

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                success: false,
                mensaje: 'El correo ya está registrado'
            });
        }

        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                success: false,
                mensaje: 'Los datos proporcionados no son válidos'
            });
        }

        console.error(error);

        res.status(500).json({
            success: false,
            mensaje: 'Error al registrar usuario'
        });
    }
};

// Actualizar usuario
const actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, correo, edad } = req.body;

        if (!nombre?.trim() || !correo?.trim() || edad === undefined || edad === '') {
            return res.status(400).json({
                success: false,
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        const usuario = await Usuario.findByPk(id);

        if (!usuario) {
            return res.status(404).json({
                success: false,
                mensaje: 'Usuario no encontrado'
            });
        }

        await usuario.update({
            nombre: nombre.trim(),
            correo: correo.trim(),
            edad: Number(edad)
        });

        res.status(200).json({
            success: true,
            mensaje: 'Usuario actualizado correctamente',
            data: usuario
        });

    } catch (error) {
        if (
            error.name === 'SequelizeUniqueConstraintError' ||
            error.name === 'SequelizeValidationError'
        ) {
            return res.status(400).json({
                success: false,
                mensaje: 'Los datos no son válidos o el correo ya está registrado'
            });
        }

        console.error(error);

        res.status(500).json({
            success: false,
            mensaje: 'Error al actualizar usuario'
        });
    }
};

// Eliminar usuario
const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;

        const usuario = await Usuario.findByPk(id);

        if (!usuario) {
            return res.status(404).json({
                success: false,
                mensaje: 'Usuario no encontrado'
            });
        }

        await usuario.destroy();

        res.status(200).json({
            success: true,
            mensaje: 'Usuario eliminado correctamente'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            mensaje: 'Error al eliminar usuario'
        });
    }
};

module.exports = {
    obtenerUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
};
