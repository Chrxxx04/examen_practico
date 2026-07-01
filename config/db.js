const mongoose = require('mongoose');

const conectarDB = async () => {
    try {
        // Intentamos conectarnos usando la variable de entorno
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Conexión exitosa a MongoDB Atlas');
    } catch (error) {
        console.error('❌ Error al conectar a la base de datos:', error.message);
        process.exit(1); // Detiene la aplicación si falla
    }
};

module.exports = conectarDB;