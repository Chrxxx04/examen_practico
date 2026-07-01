require('dotenv').config(); 
const express = require('express');
const session = require('express-session');
const conectarDB = require('./config/db');
const Usuario = require('./models/usuario');

const app = express();

conectarDB();

app.set('view engine', 'ejs'); 
app.use(express.urlencoded({ extended: true })); 


app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));


// 1. Vista de Login
app.get('/', (req, res) => {
    res.render('login', { error: null });
});

// 2. Procesar el Login (POST)
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        // Buscamos si el usuario existe con esa contraseña exacta
        const usuarioEncontrado = await Usuario.findOne({ username, password });

        if (usuarioEncontrado) {
            // Guardamos al usuario en la sesión
            req.session.usuario = usuarioEncontrado.username;
            return res.redirect('/panel');
        } else {
            // Si no coincide, recargamos el login con un mensaje de error
            return res.render('login', { error: 'Credenciales incorrectas.' });
        }
    } catch (error) {
        res.status(500).send('Error en el servidor');
    }
});

// 3. Vista del Panel (Protegida)
app.get('/panel', (req, res) => {
    // Si no hay sesión iniciada, lo botamos al login
    if (!req.session.usuario) {
        return res.redirect('/');
    }
    // "Hacer algo adicional dentro del panel" -> Mandamos datos dinámicos
    const datosExtra = [
        { id: 1, item: "Revisión de Inventario de Veterinaria" },
        { id: 2, item: "Control de Libros en Almacén" },
        { id: 3, item: "Reporte de Base de Datos Limpia" }
    ];

    res.render('panel', { usuario: req.session.usuario, tareas: datosExtra });
});

// 4. Cerrar Sesión
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));