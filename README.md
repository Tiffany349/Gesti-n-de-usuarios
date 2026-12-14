# User Management System

A web application for managing user information, featuring a React interface, REST API integration, MySQL database, and CRUD operations to create, view, update, and delete user records.

## About the Project

This project is a full-stack web application built using a client-server architecture. It allows users to manage personal information through an interactive interface connected to a backend API and a MySQL database.

## Technologies Used

- **React:** Frontend development.
- **Vite:** Development server and build tool.
- **JavaScript:** Application logic.
- **Node.js:** Backend runtime environment.
- **Express.js:** REST API development.
- **MySQL:** Relational database management.
- **Sequelize:** Object-Relational Mapping (ORM).
- **XAMPP:** Local database environment.
- **phpMyAdmin:** Database administration.
- **Git & GitHub:** Version control.

## Project Structure

```text
MiAplicacion/
│
├── frontend/
│   └── React application
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server files
│
└── mi_aplicacion.sql
```

## Features

- Register new users.
- Display registered users in a table.
- Edit existing user information.
- Delete users with confirmation.
- Validate required fields.
- Validate email format.
- Prevent duplicate email registrations.
- Connect the frontend with the backend through HTTP requests.

## Database

The application uses a MySQL database named `mi_aplicacion`, with a `usuarios` table containing the following fields:

| Field | Description |
|---|---|
| `id` | Unique user identifier |
| `nombre` | User's full name |
| `correo` | User's email address |
| `edad` | User's age |
| `createdAt` | Record creation date |
| `updatedAt` | Last update date |

Sequelize manages the database connection and interaction.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/usuarios` | Retrieve all users |
| POST | `/api/usuarios` | Create a new user |
| PUT | `/api/usuarios/:id` | Update an existing user |
| DELETE | `/api/usuarios/:id` | Delete a user |

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MySQL (XAMPP recommended)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Tiffany349/Gesti-n-de-usuarios.git
cd Gesti-n-de-usuarios
```

### 2. Set up the database

1. Start Apache and MySQL in XAMPP.
2. Open phpMyAdmin at `http://localhost/phpmyadmin`.
3. Import the `mi_aplicacion.sql` file.
4. Make sure the database is named `mi_aplicacion`.

### 3. Configure and run the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
DB_NAME=mi_aplicacion
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost
DB_PORT=3306
PORT=3000
```

Start the backend:

```bash
npm run dev
```

### 4. Configure and run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

## Project Architecture

The application follows a client-server architecture:

- **Frontend:** React handles the user interface and interactions.
- **Backend:** Node.js and Express process HTTP requests and manage application logic.
- **Database:** MySQL stores user information.
- **ORM:** Sequelize facilitates communication between the backend and the database.

## Author

**Tiffany Benitez**

GitHub: [@Tiffany349](https://github.com/Tiffany349)
