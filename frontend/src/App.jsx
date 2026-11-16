
import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/api/usuarios';

function App() {
    const [usuarios, setUsuarios] = useState([]);

    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [edad, setEdad] = useState('');

    const [usuarioEditando, setUsuarioEditando] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    // Consultar usuarios
    const obtenerUsuarios = async () => {
        try {
            const respuesta = await fetch(API_URL);
            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.mensaje);
            }

            setUsuarios(resultado.data);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        obtenerUsuarios();
    }, []);

    // Limpiar formulario
    const limpiarFormulario = () => {
        setNombre('');
        setCorreo('');
        setEdad('');
        setUsuarioEditando(null);
    };

    // Registrar o actualizar usuario
    const guardarUsuario = async (e) => {
        e.preventDefault();

        setCargando(true);
        setMensaje('');
        setError('');

        const editando = usuarioEditando !== null;

        const url = editando
            ? `${API_URL}/${usuarioEditando}`
            : API_URL;

        try {
            const respuesta = await fetch(url, {
                method: editando ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    nombre,
                    correo,
                    edad: Number(edad)
                })
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.mensaje || 'Error al guardar usuario');
            }

            setMensaje(resultado.mensaje);
            limpiarFormulario();

            await obtenerUsuarios();

        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    };

    // Preparar edición
    const editarUsuario = (usuario) => {
        setUsuarioEditando(usuario.id);
        setNombre(usuario.nombre);
        setCorreo(usuario.correo);
        setEdad(usuario.edad);
        setMensaje('');
        setError('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Eliminar usuario
    const eliminarUsuario = async (id) => {
        const confirmar = window.confirm(
            '¿Estás segura de que deseas eliminar este usuario?'
        );

        if (!confirmar) return;

        setMensaje('');
        setError('');

        try {
            const respuesta = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.mensaje || 'Error al eliminar usuario');
            }

            setMensaje(resultado.mensaje);

            if (usuarioEditando === id) {
                limpiarFormulario();
            }

            await obtenerUsuarios();

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main className="contenedor">

            <header className="encabezado">
                <h1>Gestión de usuarios</h1>
                <p>React + Node.js + MySQL</p>
            </header>

            {/* FORMULARIO */}
            <section className="tarjeta">
                <h2>
                    {usuarioEditando
                        ? 'Editar usuario'
                        : 'Registrar usuario'}
                </h2>

                <form onSubmit={guardarUsuario}>

                    <div className="campo">
                        <label>Nombre completo</label>
                        <input
                            type="text"
                            placeholder="Ingresa tu nombre"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label>Correo electrónico</label>
                        <input
                            type="email"
                            placeholder="correo@ejemplo.com"
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label>Edad</label>
                        <input
                            type="number"
                            placeholder="Ingresa tu edad"
                            min="1"
                            max="120"
                            value={edad}
                            onChange={(e) => setEdad(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" disabled={cargando}>
                        {cargando
                            ? 'Guardando...'
                            : usuarioEditando
                                ? 'Guardar cambios'
                                : 'Registrar usuario'}
                    </button>

                    {usuarioEditando && (
                        <button
                            type="button"
                            className="btn-cancelar"
                            onClick={limpiarFormulario}
                        >
                            Cancelar edición
                        </button>
                    )}

                </form>

                {mensaje && (
                    <p className="mensaje-exito">{mensaje}</p>
                )}

                {error && (
                    <p className="mensaje-error">{error}</p>
                )}
            </section>

            {/* TABLA DE USUARIOS */}
            <section className="tarjeta">
                <h2>Usuarios registrados</h2>

                {usuarios.length === 0 ? (
                    <p className="vacio">
                        Todavía no hay usuarios registrados.
                    </p>
                ) : (
                    <div className="tabla-contenedor">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Correo</th>
                                    <th>Edad</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {usuarios.map((usuario) => (
                                    <tr key={usuario.id}>
                                        <td>{usuario.id}</td>
                                        <td>{usuario.nombre}</td>
                                        <td>{usuario.correo}</td>
                                        <td>{usuario.edad}</td>

                                        <td className="acciones">
                                            <button
                                                type="button"
                                                className="btn-editar"
                                                onClick={() => editarUsuario(usuario)}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                type="button"
                                                className="btn-eliminar"
                                                onClick={() => eliminarUsuario(usuario.id)}
                                            >
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

        </main>
    );
}

export default App;
