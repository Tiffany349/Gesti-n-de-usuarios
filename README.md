# Descripción del desarrollo de la aplicación web

## 1. Introducción

Se inició el desarrollo de una aplicación web utilizando tecnologías modernas de desarrollo, con el objetivo de crear un sistema que permita registrar, consultar, actualizar y eliminar información de usuarios.

El proyecto está construido con una arquitectura cliente-servidor, utilizando **React** para el frontend, **Node.js y Express** para el backend, y **MySQL** como sistema de gestión de base de datos.

## 2. Tecnologías utilizadas

Para el desarrollo se instalaron y configuraron las siguientes herramientas:

- **Visual Studio Code:** editor de código utilizado para desarrollar el proyecto.
- **Node.js:** entorno de ejecución de JavaScript para el backend.
- **npm:** administrador de paquetes.
- **React:** biblioteca utilizada para construir la interfaz de usuario.
- **Vite:** herramienta para crear y ejecutar el proyecto React.
- **Express:** framework utilizado para desarrollar la API.
- **MySQL:** sistema de gestión de bases de datos.
- **XAMPP:** herramienta utilizada para administrar y ejecutar MySQL.
- **phpMyAdmin:** interfaz para administrar la base de datos.
- **Sequelize:** ORM utilizado para conectar el backend con MySQL.
- **Git:** herramienta de control de versiones.

## 3. Estructura del proyecto

Se creó una carpeta principal llamada `MiAplicacion`, organizada en dos partes:

- **frontend:** contiene la aplicación desarrollada con React y Vite.
- **backend:** contiene el servidor desarrollado con Node.js y Express.

Dentro del backend se organizaron carpetas para configurar la conexión a la base de datos, definir los modelos, crear los controladores y establecer las rutas de la API.

## 4. Configuración de la base de datos

Se instaló XAMPP y se habilitó el servicio MySQL. Posteriormente, mediante phpMyAdmin, se creó una base de datos llamada `mi_aplicacion`.

Dentro de esta base de datos se creó la tabla `usuarios`, que contiene los siguientes campos:

- `id`: identificador único y autoincremental.
- `nombre`: nombre del usuario.
- `correo`: correo electrónico del usuario, con restricción de unicidad.
- `edad`: edad del usuario.
- `createdAt`: fecha de creación del registro.
- `updatedAt`: fecha de la última actualización.

También se configuró la conexión entre Node.js y MySQL mediante Sequelize y variables de entorno almacenadas en el archivo `.env`.

## 5. Desarrollo del backend

Se configuró un servidor utilizando Node.js y Express, preparado para recibir solicitudes HTTP y comunicarse con la base de datos.

Se implementaron las siguientes funcionalidades:

- Conexión con la base de datos MySQL.
- Configuración de CORS para permitir la comunicación con el frontend.
- Configuración de Express para recibir datos en formato JSON.
- Creación de rutas para administrar usuarios.
- Implementación de controladores para ejecutar las operaciones sobre los registros.

Se desarrolló una API REST con las siguientes operaciones:

| Método HTTP | Ruta | Funcionalidad |
|---|---|---|
| GET | `/api/usuarios` | Consultar todos los usuarios. |
| POST | `/api/usuarios` | Registrar un nuevo usuario. |
| PUT | `/api/usuarios/:id` | Actualizar un usuario existente. |
| DELETE | `/api/usuarios/:id` | Eliminar un usuario. |

Además, se crearon rutas para comprobar que el servidor y la API funcionan correctamente.

## 6. Desarrollo del frontend

Se creó una interfaz gráfica utilizando React y JSX, con estilos CSS para mejorar su presentación.

La aplicación cuenta con un formulario que permite ingresar los siguientes datos:

- Nombre.
- Correo electrónico.
- Edad.

También se desarrolló una tabla para mostrar los usuarios registrados en la base de datos.

Se implementó la comunicación entre React y el backend mediante solicitudes `fetch`, permitiendo que la información se envíe y se consulte desde la API.

## 7. Implementación del CRUD

Se incorporaron las cuatro operaciones principales para administrar la información de los usuarios:

**Crear:** permite registrar nuevos usuarios mediante un formulario.

**Leer:** permite consultar y visualizar los usuarios almacenados en MySQL.

**Actualizar:** permite seleccionar un usuario, cargar sus datos en el formulario y modificar su información.

**Eliminar:** permite borrar un usuario seleccionado, solicitando confirmación antes de ejecutar la operación.

Estas funcionalidades conforman el CRUD (Create, Read, Update, Delete), que representa la base de un sistema de gestión de información.

## 8. Seguridad y validaciones básicas

Se configuraron validaciones para evitar registros incompletos o incorrectos. Por ejemplo, se establecieron restricciones para los campos obligatorios, el formato del correo electrónico y el rango permitido para la edad.

También se manejaron respuestas de error cuando se intenta registrar un correo que ya existe o cuando se busca actualizar o eliminar un usuario que no se encuentra en la base de datos.

## 9. Estado actual del proyecto

Hasta esta etapa se ha configurado el entorno de desarrollo, creado la base de datos, establecido la conexión entre el backend y MySQL, desarrollado la API REST y construido una interfaz web que permite administrar usuarios mediante las operaciones CRUD.

La aplicación cuenta con una estructura organizada que permitirá incorporar nuevas funcionalidades y ampliar el sistema en las siguientes etapas.

## 10. Conclusión

El desarrollo realizado representa la primera etapa de construcción de una aplicación web completa utilizando JavaScript. Se logró integrar React, Node.js, Express y MySQL, estableciendo la comunicación entre la interfaz gráfica, el servidor y la base de datos.

La estructura implementada constituye una base sólida para continuar desarrollando el proyecto, agregando nuevas características, mejorando la experiencia del usuario y ampliando las capacidades del sistema.
